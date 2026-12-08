#!/usr/bin/env python3
"""IRON FRONT 3D — Unity Build Automation (Unity Cloud) client.

Drives the official Build Automation V2 REST API so the committed Unity project
in `UnityProject/` is built on Unity's own cloud builders. Those builders come
with Unity's licence included, so no `UNITY_LICENSE` secret and no local Unity
Hub / Unity Editor are involved.

Credentials come from the environment and are never written to the repository:

    UBA_KEY_ID      service account key id       (cloud.unity.com → Administration → Service accounts)
    UBA_SECRET      service account secret
    UBA_ORG_ID      Unity Cloud organisation id
    UBA_PROJECT_ID  Build Automation project id
    UBA_TARGET_ID   build target id of the Android configuration

Typical use (the target itself is created once in the Unity Cloud dashboard):

    python3 tools/unity/uba.py targets
    python3 tools/unity/uba.py build --branch unity-urp-migration
    python3 tools/unity/uba.py run --out Builds/IronFront3D.apk

`run` = create build → poll until it finishes → download the APK. The build log
is available in the dashboard; on failure this script prints the API error and
the link to inspect the log.
"""

import argparse
import base64
import gzip
import io
import json
import os
import sys
import time
import urllib.error
import urllib.request
import zipfile

API_BASE = os.environ.get("UBA_API_BASE", "https://build-automation.services.api.unity.com/v2")
DEFAULT_TIMEOUT = 5400  # 90 min: an IL2CPP ARM64 Unity build can take a while
FINAL_STATES = {"success", "failure", "canceled", "cancelled", "failed"}


class UbaError(RuntimeError):
    pass


def load_config():
    keys = ["UBA_KEY_ID", "UBA_SECRET", "UBA_ORG_ID", "UBA_PROJECT_ID"]
    values = {k: os.environ.get(k, "").strip() for k in keys}
    missing = [k for k in keys if not values[k]]
    if missing:
        raise UbaError(
            "missing environment variable(s): " + ", ".join(missing) + "\n"
            "Create a Unity Cloud service account (Administration → Service accounts),\n"
            "then export the four values. Never commit them."
        )
    token = base64.b64encode(
        (values["UBA_KEY_ID"] + ":" + values["UBA_SECRET"]).encode("utf-8")
    ).decode("ascii")
    return token, values["UBA_ORG_ID"], values["UBA_PROJECT_ID"]


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    """Keep the 3xx of the download-link endpoint so its JSON body can be read."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):  # noqa: D401
        return None


def download_link(token, path):
    """Ask for a signed artifact URL.

    The endpoint answers with 303 and the signed URL in the body (JSON string
    or {"url": ...}); it sets no Location header, so redirects must be off.
    """
    request = urllib.request.Request(API_BASE + path, method="GET")
    request.add_header("Authorization", "Basic " + token)
    request.add_header("Accept", "application/json")
    opener = urllib.request.build_opener(_NoRedirect)
    try:
        with opener.open(request, timeout=90) as response:
            raw = response.read()
    except urllib.error.HTTPError as exc:
        if exc.code not in (301, 302, 303, 307, 308):
            detail = exc.read().decode("utf-8", "replace")
            raise UbaError("GET %s → HTTP %s: %s" % (path, exc.code, detail[:1500])) from None
        raw = exc.read()
    except urllib.error.URLError as exc:
        raise UbaError("GET %s → network error: %s" % (path, exc.reason)) from None
    text = raw.decode("utf-8", "replace").strip()
    if not text:
        return None
    try:
        data = json.loads(text)
    except json.JSONDecodeError:
        return text.strip('"') or None
    if isinstance(data, str):
        return data
    if isinstance(data, dict):
        for key in ("url", "signedUrl", "signed_url", "href", "location"):
            value = data.get(key)
            if isinstance(value, str) and value:
                return value
    return None


def api(method, path, token, body=None, timeout=90):
    url = API_BASE + path
    data = json.dumps(body).encode("utf-8") if body is not None else None
    request = urllib.request.Request(url, data=data, method=method)
    request.add_header("Authorization", "Basic " + token)
    request.add_header("Accept", "application/json")
    if data is not None:
        request.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            raw = response.read()
            status = response.status
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")
        raise UbaError("%s %s → HTTP %s: %s" % (method, path, exc.code, detail[:2000])) from None
    except urllib.error.URLError as exc:
        raise UbaError("%s %s → network error: %s" % (method, path, exc.reason)) from None
    if not raw:
        return status, {}
    try:
        return status, json.loads(raw)
    except json.JSONDecodeError:
        return status, raw.decode("utf-8", "replace")



class _RedirectCaught(Exception):
    def __init__(self, url):
        super().__init__(url)
        self.url = url


class _CaptureRedirect(urllib.request.HTTPRedirectHandler):
    """Raises with the redirect target instead of following it (the signed log
    URL rejects the service-account Authorization header)."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        raise _RedirectCaught(newurl)


def fetch_log(token, path):
    """Returns one build's log text, following the signed redirect without auth."""
    request = urllib.request.Request(API_BASE + path)
    request.add_header("Authorization", "Basic " + token)
    request.add_header("Accept", "text/plain, */*")
    opener = urllib.request.build_opener(_CaptureRedirect)
    try:
        with opener.open(request, timeout=120) as response:
            return response.read().decode("utf-8", "replace")
    except _RedirectCaught as exc:
        plain = urllib.request.Request(exc.url)
        with urllib.request.urlopen(plain, timeout=240) as response:
            raw = response.read()
    if raw[:2] == b"\x1f\x8b":
        raw = gzip.decompress(raw)
    elif raw[:2] == b"PK":
        with zipfile.ZipFile(io.BytesIO(raw)) as archive:
            return "\n\n".join(
                archive.read(name).decode("utf-8", "replace") for name in archive.namelist()
            )
    return raw.decode("utf-8", "replace")


def target_path(org, project, target, suffix=""):
    return "/orgs/%s/projects/%s/buildtargets/%s%s" % (org, project, target, suffix)


def resolve_target(args, token):
    target = (args.target or os.environ.get("UBA_TARGET_ID", "")).strip()
    if target:
        return target
    _, org, project = load_config()
    _, targets = api("GET", "/orgs/%s/projects/%s/buildtargets" % (org, project), token)
    items = targets if isinstance(targets, list) else targets.get("buildtargets", [])
    ids = [t.get("buildtargetid") or t.get("id") for t in items if isinstance(t, dict)]
    ids = [i for i in ids if i]
    if len(ids) == 1:
        print("using the only build target: %s" % ids[0])
        return ids[0]
    raise UbaError(
        "set UBA_TARGET_ID (or --target). Available targets: " + (", ".join(ids) or "none")
    )


def cmd_targets(args):
    token, org, project = load_config()
    _, data = api("GET", "/orgs/%s/projects/%s/buildtargets" % (org, project), token)
    items = data if isinstance(data, list) else data.get("buildtargets", [])
    if not items:
        print("no build targets yet — create the Android target in the Unity Cloud dashboard")
        return 0
    for item in items:
        print(
            "%-24s platform=%-10s branch=%-22s unity=%s"
            % (
                item.get("buildtargetid") or item.get("id"),
                item.get("platform"),
                (item.get("settings") or {}).get("scm", {}).get("branch"),
                (item.get("settings") or {}).get("unityVersion"),
            )
        )
    return 0


def start_build(args, token, org, project, target):
    body = {"clean": True}
    if args.branch:
        body["branch"] = args.branch
    status, data = api("POST", target_path(org, project, target, "/builds"), token, body)
    # The V2 API answers with a one-element list of build objects, while older
    # responses were a plain object. Normalise both shapes.
    if isinstance(data, list):
        data = data[0] if data and isinstance(data[0], dict) else {}
    number = None
    if isinstance(data, dict):
        number = data.get("number") or data.get("build") or data.get("buildNumber")
    if not number:
        raise UbaError("build was not created (HTTP %s): %s" % (status, json.dumps(data)[:1000]))
    return number


def wait_for_build(args, token, org, project, target, number):
    deadline = time.time() + args.timeout
    last = None
    while time.time() < deadline:
        _, data = api("GET", target_path(org, project, target, "/builds/%s" % number), token)
        state = str((data or {}).get("buildStatus") or (data or {}).get("status") or "").lower()
        if state != last:
            print("build #%s → %s" % (number, state or "unknown"))
            last = state
        if state in FINAL_STATES:
            print(json.dumps(data, indent=2)[:4000])
            if state != "success":
                raise UbaError(
                    "build #%s finished as %s — open the build in the Unity Cloud dashboard "
                    "(DevOps → Build Automation → %s → Build history) and read the log"
                    % (number, state, target)
                )
            return data
        time.sleep(args.interval)
    raise UbaError("build #%s did not finish within %ss" % (number, args.timeout))


def find_files(node, found):
    """Collect {filename, href} pairs from any shape of build/artifact JSON."""
    if isinstance(node, dict):
        filename = node.get("filename") or node.get("name")
        href = node.get("href") or node.get("url")
        if filename and str(filename).lower().endswith(".apk"):
            found.setdefault(str(filename), href if isinstance(href, str) else None)
        files = node.get("files")
        if isinstance(files, list):
            for entry in files:
                if isinstance(entry, dict) and entry.get("filename"):
                    entry_href = entry.get("href") or entry.get("url")
                    if str(entry["filename"]).lower().endswith(".apk"):
                        found.setdefault(str(entry["filename"]), entry_href if isinstance(entry_href, str) else None)
        for key, value in node.items():
            if key not in ("files",):
                find_files(value, found)
    elif isinstance(node, list):
        for entry in node:
            find_files(entry, found)
    return found


def download(args, token, org, project, target, number, build_data):
    files = find_files(build_data, {})
    if not files:
        _, artifacts = api("GET", target_path(org, project, target, "/builds/%s/artifacts" % number), token)
        files = find_files(artifacts, {})
    if not files:
        raise UbaError("build #%s reports success but exposes no .apk artifact" % number)

    # Build responses carry full paths; the download endpoint wants the bare
    # filename (the one listed in the build's links.artifacts).
    names = sorted({os.path.basename(name) for name in files})
    ordered = names
    if args.filename:
        if args.filename not in names:
            raise UbaError(
                "artifact %s not found; available: %s" % (args.filename, ", ".join(names))
            )
        ordered = [args.filename]

    signed = None
    errors = []
    for filename in ordered:
        href = files.get(filename) or next((v for k, v in files.items() if os.path.basename(k) == filename), None)
        if href and not href.startswith("/orgs/"):
            signed = href
            break
        try:
            signed = download_link(
                token,
                target_path(org, project, target, "/builds/%s/download/%s" % (number, filename)),
            )
        except UbaError as exc:
            errors.append(str(exc))
            continue
        if signed:
            break
    if not signed:
        raise UbaError(
            "no signed download URL was returned for build #%s (%s)%s"
            % (number, ", ".join(ordered), (" — " + " | ".join(errors)) if errors else "")
        )

    out = os.path.abspath(args.out)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    print("downloading %s → %s" % (filename, out))
    with urllib.request.urlopen(signed, timeout=300) as response, open(out, "wb") as handle:
        while True:
            chunk = response.read(1 << 20)
            if not chunk:
                break
            handle.write(chunk)
    size = os.path.getsize(out)
    if size < 3_000_000:
        raise UbaError("downloaded APK is only %s bytes — not a Unity build" % size)

    print("saved %s (%s bytes)" % (out, size))
    try:
        with zipfile.ZipFile(out) as apk:
            names = apk.namelist()
        has_il2cpp = any(n.startswith("lib/arm64-v8a/") and n.endswith("libil2cpp.so") for n in names)
        has_data = any(n.startswith("assets/bin/Data") for n in names)
        print("libil2cpp.so: %s | assets/bin/Data: %s" % (has_il2cpp, has_data))
        if not (has_il2cpp and has_data):
            print("warning: this APK does not look like a Unity IL2CPP build")
    except zipfile.BadZipFile:
        raise UbaError("downloaded file is not a valid APK (bad zip archive)") from None
    return out


def cmd_show(args):
    token, org, project = load_config()
    target = resolve_target(args, token)
    number = str(args.build)
    _, data = api("GET", target_path(org, project, target, "/builds/%s" % number), token)
    print(json.dumps(data, indent=2)[:30000])
    return 0


LOG_SUFFIXES = [
    "/builds/%s/log",
    "/builds/%s/logs",
    "/builds/%s/log/download",
    "/builds/%s/steps",
    "/builds/%s/output",
]


def cmd_log(args):
    """Prints the Unity Cloud build log (compile errors live there)."""
    token, org, project = load_config()
    target = resolve_target(args, token)
    number = str(args.build)
    try:
        _, data = api("GET", target_path(org, project, target, "/builds/%s" % number), token)
        if isinstance(data, dict):
            print("== build summary ==")
            print(json.dumps(data, indent=2)[:8000])
    except UbaError as exc:
        print("-- build summary failed: %s" % exc)

    for suffix in LOG_SUFFIXES:
        path = target_path(org, project, target, suffix % number)
        # The log endpoint answers with a redirect to a signed URL; ask for the
        # signed link without following it, then download without our credentials.
        try:
            text = fetch_log(token, path)
            if text and len(text.strip()) > 40:
                print("\n== %s ==" % path)
                print(text[-400000:])
                return 0
        except Exception as exc:  # noqa: BLE001
            print("-- log fetch %s failed: %s" % (path, exc))
        try:
            status, body = api("GET", path, token)
            text = body if isinstance(body, str) else json.dumps(body, indent=2)
            if text and len(text.strip()) > 40:
                print("\n== %s (HTTP %s, %d chars) ==" % (path, status, len(text)))
                print(text[:400000])
                return 0
            print("-- %s returned empty" % path)
        except UbaError as exc:
            print("-- %s" % exc)
    return 1


def cmd_build(args):
    token, org, project = load_config()
    target = resolve_target(args, token)
    number = start_build(args, token, org, project, target)
    print("started build #%s on target %s" % (number, target))
    if args.wait:
        data = wait_for_build(args, token, org, project, target, number)
        if args.out:
            download(args, token, org, project, target, number, data)
    return 0


def cmd_wait(args):
    token, org, project = load_config()
    target = resolve_target(args, token)
    number = str(args.build)
    _, data = api("GET", target_path(org, project, target, "/builds/%s" % number), token)
    state = str(data.get("buildStatus") or data.get("status") or "").lower()
    if state not in FINAL_STATES:
        data = wait_for_build(args, token, org, project, target, number)
    else:
        print("build #%s is already %s" % (number, state))
        if state != "success":
            raise UbaError("build #%s finished as %s" % (number, state))
    if args.out:
        download(args, token, org, project, target, number, data)
    return 0


def cmd_download(args):
    token, org, project = load_config()
    target = resolve_target(args, token)
    number = str(args.build)
    _, data = api("GET", target_path(org, project, target, "/builds/%s" % number), token)
    download(args, token, org, project, target, number, data)
    return 0


def cmd_artifacts(args):
    token, org, project = load_config()
    target = resolve_target(args, token)
    number = str(args.build)
    _, data = api("GET", target_path(org, project, target, "/builds/%s/artifacts" % number), token)
    print(json.dumps(data, indent=2)[:8000])
    return 0


def main(argv=None):
    parser = argparse.ArgumentParser(description="Unity Build Automation client (Build Automation V2 API)")
    parser.add_argument("--target", default="", help="build target id (default: UBA_TARGET_ID)")
    parser.add_argument("--timeout", type=int, default=DEFAULT_TIMEOUT, help="polling timeout in seconds")
    parser.add_argument("--interval", type=int, default=20, help="polling interval in seconds")
    subparsers = parser.add_subparsers(dest="command", required=True)


    subparsers.add_parser("targets", help="list build targets")

    show = subparsers.add_parser("show", help="print one build's JSON")
    show.add_argument("--build", required=True)

    log = subparsers.add_parser("log", help="print one build's log (compile errors)")
    log.add_argument("--build", required=True)

    build = subparsers.add_parser("build", help="start a build")
    build.add_argument("--branch", default="", help="branch to build (default: the target's branch)")
    build.add_argument("--wait", action="store_true", help="wait for the result")
    build.add_argument("--out", default="", help="download the APK to this path when the build succeeds")
    build.add_argument("--filename", default="", help="artifact filename to prefer")

    wait = subparsers.add_parser("wait", help="wait for an existing build")
    wait.add_argument("--build", required=True, help="build number")
    wait.add_argument("--out", default="", help="download the APK when the build succeeds")
    wait.add_argument("--filename", default="", help="artifact filename to prefer")

    art = subparsers.add_parser("artifacts", help="show a build's artifacts")
    art.add_argument("--build", required=True, help="build number")

    down = subparsers.add_parser("download", help="download a built APK")
    down.add_argument("--build", required=True, help="build number")
    down.add_argument("--out", default="Builds/IronFront3D.apk", help="destination path")
    down.add_argument("--filename", default="", help="artifact filename to prefer")

    args = parser.parse_args(argv)
    handlers = {
        "targets": cmd_targets,
        "build": cmd_build,
        "wait": cmd_wait,
        "artifacts": cmd_artifacts,
        "download": cmd_download,
        "show": cmd_show,
        "log": cmd_log,
    }
    try:
        return handlers[args.command](args)
    except UbaError as exc:
        print("error: %s" % exc, file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
