#!/usr/bin/env bash
# Builds IronFront3D-v41.apk from ../project without Gradle.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
PROJ="$ROOT/../project"
SDK="${ANDROID_SDK_ROOT:-$HOME/apkbuild/sdk}"
BT="$SDK/build-tools/34.0.0"
AJAR="$SDK/platforms/android-34/android.jar"
export JAVA_HOME="${JAVA_HOME:-$HOME/apkbuild/jdk17}"
export PATH="$JAVA_HOME/bin:$PATH"
OUT="$ROOT/build"
rm -rf "$OUT"
mkdir -p "$OUT/assets" "$OUT/gen" "$OUT/classes" "$OUT/dex" "$ROOT/res/mipmap-xxxhdpi"

cp -r "$PROJ/index.html" "$PROJ/js" "$PROJ/css" "$PROJ/pack" "$PROJ/sprites" \
      "$PROJ/sprites.json" "$PROJ/icons" "$PROJ/manifest.webmanifest" "$PROJ/sw.js" "$OUT/assets/"
cp "$PROJ/icons/icon-512.png" "$ROOT/res/mipmap-xxxhdpi/ic_launcher.png"

"$BT/aapt2" compile --dir "$ROOT/res" -o "$OUT/res.zip"
"$BT/aapt2" link -o "$OUT/base.apk" -I "$AJAR" \
  --manifest "$ROOT/AndroidManifest.xml" -R "$OUT/res.zip" -A "$OUT/assets" \
  --min-sdk-version 23 --target-sdk-version 34 --version-code 41 --version-name 4.1

javac -source 8 -target 8 -bootclasspath "$AJAR" -d "$OUT/classes" \
  $(find "$ROOT/src" -name '*.java')
"$BT/d8" --lib "$AJAR" --min-api 23 --output "$OUT/dex" \
  $(find "$OUT/classes" -name '*.class')
(cd "$OUT/dex" && zip -q "$OUT/base.apk" classes.dex)
"$BT/zipalign" -f 4 "$OUT/base.apk" "$OUT/aligned.apk"

KS="$ROOT/ironfront.jks"
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -alias ironfront -storepass ironfront \
    -keypass ironfront -dname "CN=Iron Front,O=IronFront,C=US" \
    -keyalg RSA -keysize 2048 -validity 10000
fi
"$BT/apksigner" sign --ks "$KS" --ks-pass pass:ironfront --key-pass pass:ironfront \
  --out "$ROOT/IronFront3D-v41.apk" "$OUT/aligned.apk"
"$BT/apksigner" verify --print-certs "$ROOT/IronFront3D-v41.apk" | head -4
ls -lh "$ROOT/IronFront3D-v41.apk"
