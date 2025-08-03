# Pastoo App repository

### Setting JAVA_HOME

To avoid errors when running `react-native run-android` you need to set `JAVA_HOME` and preferably add it to your start up script e.g. `.bash_profile`.

Android Studio comes with a default version of JDK so you can use it:

```bash
export JAVA_HOME=/Applications/Android\ Studio.app/Contents/jre/Contents/Home/
```

## Releasing Android APK
Read details from https://reactnative.dev/docs/signed-apk-android
### Generate and add Signing key to project
```bash
export key_store="android/app/pastoo-android.keystore"
export key_alias="pastoo-android"
sudo "$JAVA_HOME/bin/keytool" -genkey -v -keystore $key_store -alias $key_alias -keyalg RSA -keysize 2048 -validity 10000
```
To prevent credentials from being checked into git:

```bash
cat <<EOF > ~/.gradle/gradle.properties
MYAPP_UPLOAD_STORE_FILE=$key_store
MYAPP_UPLOAD_KEY_ALIAS=$key_alias
MYAPP_UPLOAD_STORE_PASSWORD=123456
MYAPP_UPLOAD_KEY_PASSWORD=123456
EOF
```

```bash
vi android/app/build.gradle
```

```bash
...
android {
    ...
    defaultConfig { ... }
    signingConfigs {
        release {
            if (project.hasProperty('MYAPP_UPLOAD_STORE_FILE')) {
                storeFile file(MYAPP_UPLOAD_STORE_FILE)
                storePassword MYAPP_UPLOAD_STORE_PASSWORD
                keyAlias MYAPP_UPLOAD_KEY_ALIAS
                keyPassword MYAPP_UPLOAD_KEY_PASSWORD
            }
        }
    }
    buildTypes {
        release {
            ...
            signingConfig signingConfigs.release
        }
    }
}
...
```

### Generate AAB

```bash
./android/gradlew bundleRelease
```

Generate AAB can be found in `android/app/build/outputs/bundle/release/app-release.aab`

To test the `release` on local machine:

```bash
npx react-native run-android --variant=release
```

## Notes
* Make sure gradle.properties does not include `org.gradle.configureondemand=true` as that will make the release build skip bundling JS and assets into the app binary

## Troubleshooting
* If `npx react-native run-android --variant=release` fails with:
```
INSTALL_FAILED_UPDATE_INCOMPATIBLE: Package com.pastooapp signatures do not match previously installed version; ignoring!
```
you need to run:
```bash
adb uninstall com.pastooapp
```
