#!/usr/bin/env bash
# إعادة توقيع APK بمفتاح الإصدار الثابت لـ IRON FRONT 3D.
#
# لماذا: Unity Cloud Build يوقّع كل بناء بمفتاح debug جديد، فيرفض أندرويد
# تثبيت البناء الجديد فوق نسخة مثبتة بمفتاح آخر ("Application non installée").
# إعادة التوقيع هنا بمفتاح ثابت واحد تعني أن كل التحديثات القادمة تُثبَّت فوق
# بعضها بدون حذف اللعبة.
#
# الاستخدام:
#   tools/android/sign_apk.sh in.apk out.apk
#
# المتطلبات: java (JRE 17+)، zipalign و apksigner من Android build-tools.
# يمكن تنزيلهما بدون صلاحيات root:
#   JRE:          https://github.com/adoptium/temurin17-binaries/releases (jre_x64_linux)
#   build-tools:  https://dl.google.com/android/repository/build-tools_r34-linux.zip
# ثم:  export PATH=/path/to/jdk-17.x/bin:/path/to/android-14:$PATH

set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
KS="$HERE/ironfront-release.keystore"
STOREPASS="${IRONFRONT_STOREPASS:-ironfront2026}"
ALIAS="${IRONFRONT_KEY_ALIAS:-ironfront}"

IN="${1:?usage: sign_apk.sh in.apk out.apk}"
OUT="${2:?usage: sign_apk.sh in.apk out.apk}"

command -v zipalign >/dev/null || { echo "zipalign not found in PATH" >&2; exit 1; }
command -v apksigner >/dev/null || { echo "apksigner not found in PATH" >&2; exit 1; }

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

zipalign -f -p 4 "$IN" "$TMP/aligned.apk"
apksigner sign \
  --ks "$KS" --ks-pass "pass:$STOREPASS" --key-pass "pass:$STOREPASS" \
  --ks-key-alias "$ALIAS" \
  --v2-signing-enabled true --v3-signing-enabled true \
  --min-sdk-version 24 \
  --out "$OUT" "$TMP/aligned.apk"

apksigner verify --verbose "$OUT" | head -6
echo "cert sha256: $(apksigner verify --print-certs "$OUT" | sed -n 's/.*SHA-256 digest: //p' | head -1)"
sha256sum "$OUT"
