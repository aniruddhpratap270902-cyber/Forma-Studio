import java.util.Properties

plugins {
    id("com.android.application")
}

val signingPropertiesFile = rootProject.file("signing.properties")
val signingProperties = Properties()
if (signingPropertiesFile.isFile) {
    signingPropertiesFile.inputStream().use { signingProperties.load(it) }
}

android {
    namespace = "studio.forma"
    compileSdk = 36

    defaultConfig {
        applicationId = "studio.forma"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    if (signingPropertiesFile.isFile) {
        val releaseSigning = signingConfigs.create("config") {
            keyAlias = "mobileprotectt"
            storeFile = file(signingProperties.getProperty("storeFile", "C:/Key/MobileProtectt.jks"))
            storePassword = requireNotNull(signingProperties.getProperty("storePassword")) {
                "Set storePassword in signing.properties."
            }
            keyPassword = requireNotNull(signingProperties.getProperty("keyPassword")) {
                "Set keyPassword in signing.properties."
            }
            enableV1Signing = false
            enableV2Signing = true
        }
        buildTypes.named("release") {
            signingConfig = releaseSigning
        }
    }
}
