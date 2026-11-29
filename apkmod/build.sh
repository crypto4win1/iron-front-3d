#!/usr/bin/env bash
# Builds a signed Iron Front APK from ../project without Gradle.
# Version/signing can be overridden from the environment (used by CI).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
PROJ="$ROOT/../project"
SDK="${ANDROID_SDK_ROOT:-$HOME/apkbuild/sdk}"
BT="$SDK/build-tools/34.0.0"
AJAR="$SDK/platforms/android-34/android.jar"
export JAVA_HOME="${JAVA_HOME:-$HOME/apkbuild/jdk17}"
export PATH="$JAVA_HOME/bin:$PATH"

APP_VERSION_CODE="${APP_VERSION_CODE:-41}"
APP_VERSION_NAME="${APP_VERSION_NAME:-4.1}"
APK_NAME="${APK_NAME:-IronFront3D-v41.apk}"
KS_PASS="${KS_PASS:-ironfront}"
KEY_ALIAS="${KEY_ALIAS:-ironfront}"
KEY_PASS="${KEY_PASS:-ironfront}"

OUT="$ROOT/build"
rm -rf "$OUT"
mkdir -p "$OUT/assets" "$OUT/gen" "$OUT/classes" "$OUT/dex" "$ROOT/res/mipmap-xxxhdpi"

cp -r "$PROJ/index.html" "$PROJ/js" "$PROJ/css" "$PROJ/pack" "$PROJ/sprites" \
      "$PROJ/sprites.json" "$PROJ/icons" "$PROJ/manifest.webmanifest" "$PROJ/sw.js" "$OUT/assets/"
cp "$PROJ/icons/icon-512.png" "$ROOT/res/mipmap-xxxhdpi/ic_launcher.png"

"$BT/aapt2" compile --dir "$ROOT/res" -o "$OUT/res.zip"
"$BT/aapt2" link -o "$OUT/base.apk" -I "$AJAR" \
  --manifest "$ROOT/AndroidManifest.xml" -R "$OUT/res.zip" -A "$OUT/assets" \
  --min-sdk-version 23 --target-sdk-version 34 \
  --version-code "$APP_VERSION_CODE" --version-name "$APP_VERSION_NAME" \
  --no-compress

javac -source 8 -target 8 -bootclasspath "$AJAR" -d "$OUT/classes" \
  $(find "$ROOT/src" -name '*.java')
"$BT/d8" --lib "$AJAR" --min-api 23 --output "$OUT/dex" \
  $(find "$OUT/classes" -name '*.class')
(cd "$OUT/dex" && zip -0 -q "$OUT/base.apk" classes.dex)
"$BT/zipalign" -f 4 "$OUT/base.apk" "$OUT/aligned.apk"

KS="$ROOT/ironfront.jks"
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -alias "$KEY_ALIAS" -storepass "$KS_PASS" \
    -keypass "$KEY_PASS" -dname "CN=Iron Front,O=IronFront,C=US" \
    -keyalg RSA -keysize 2048 -validity 10000
fi
"$BT/apksigner" sign --ks "$KS" --ks-pass pass:"$KS_PASS" --ks-key-alias "$KEY_ALIAS" \
  --key-pass pass:"$KEY_PASS" --out "$ROOT/$APK_NAME" "$OUT/aligned.apk"
"$BT/apksigner" verify --print-certs "$ROOT/$APK_NAME" | head -4
ls -lh "$ROOT/$APK_NAME"
