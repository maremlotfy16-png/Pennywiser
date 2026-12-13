plugins {
    id("com.android.application")
}

android {
    namespace = "com.mariam.pennywise"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.mariam.pennywise"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    // WebViewAssetLoader: serves the bundled app from the APK over a real https origin,
    // which is what lets the WebView keep localStorage between launches.
    implementation("androidx.webkit:webkit:1.11.0")
}
