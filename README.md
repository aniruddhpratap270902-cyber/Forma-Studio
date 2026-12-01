# Forma Studio

An offline Android fitting room with two adult models, eight outfits, body shaping and six skin tones. Drag to orbit, pinch to zoom or use two fingers to pan. Close-up frames the face. Turntable rotates the view hands-free. Each model's outfit and proportions are saved on this device.

## Run

Open this folder in Android Studio with JDK 17 and Android SDK 36. Run the app module on an Android 8.0 or newer device with OpenGL ES 3 and an updated WebView with WebGL 2 support. On Windows, build the debug APK with `gradlew.bat assembleDebug`.

## Viewer development

The Android build includes the compiled viewer and assets. To rebuild after changing `viewer/studio.js` or the vendored runtime, run `npm ci` and `npm run bundle` from the project root before the Android build.

## Models and rendering

[HumanForge](https://github.com/abdulrehman043/humanforge) supplies the MIT-licensed runtime and MakeHuman-derived CC0 human and wardrobe assets. The viewer uses 2048-pixel skin maps, textured garment meshes and available fabric normal maps. Body changes refit garment vertices to the underlying shape. The outfits use fitted geometry with baked folds. Live fabric dynamics and scanned digital doubles are outside this version.

Three.js renders the fitting room in a local WebView. The app requests no internet permission. Third-party licenses and asset credits ship under `app/src/main/assets/licenses`.

## Release signing

The local checkout uses the `mobileprotectt` alias and v2 APK signing with v1 disabled. To sign a release in another checkout, create a root-level `signing.properties` with `storePassword` and `keyPassword`. Set `storeFile` if the keystore is outside `C:/Key/MobileProtectt.jks`. Git ignores this file.

Run `gradlew.bat :app:assembleRelease` to build the release APK. A checkout without `signing.properties` builds an unsigned release. Debug builds use the Android debug key.
