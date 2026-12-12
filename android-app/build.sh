#!/usr/bin/env bash
# Builds Phoenix-Academy.apk (a WebView wrapper around the live library site).
# Needs ANDROID_HOME with platforms;android-35 and build-tools;35.0.0, plus a JDK.
# Signing: KEYSTORE=path KEYSTORE_PASS=... ./build.sh  (keep the keystore private; never commit it)
set -euo pipefail
cd "$(dirname "$0")"
B=$ANDROID_HOME/build-tools/35.0.0; J=$ANDROID_HOME/platforms/android-35/android.jar
rm -rf build && mkdir -p build/res build/gen build/classes build/dex
$B/aapt2 compile --dir res -o build/res/res.zip
$B/aapt2 link -I $J --manifest AndroidManifest.xml -o build/unsigned.apk --java build/gen build/res/res.zip
javac -Xlint:-options --release 8 -classpath $J -d build/classes $(find src build/gen -name '*.java')
$B/d8 --release --min-api 24 --lib $J --output build/dex $(find build/classes -name '*.class')
(cd build/dex && zip -q ../unsigned.apk classes.dex)
$B/zipalign -f -p 4 build/unsigned.apk build/aligned.apk
$B/apksigner sign --ks "$KEYSTORE" --ks-key-alias phoenix --ks-pass "pass:$KEYSTORE_PASS" --out build/Phoenix-Academy.apk build/aligned.apk
echo "Built build/Phoenix-Academy.apk"
