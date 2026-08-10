# NRI AIML Portal - APK Build Guide

Your project is now fully wrapped and configured with **Capacitor**! 

To get your Android APK file, choose one of the following two options (Online Cloud Builder vs Local Build).

---

## ⚡ Option A: Online Cloud Compiler (Easiest - 1 Minute)
Since you do not have Android SDK or Java JDK installed on your laptop, you can compile the APK in the cloud using **VoltBuilder** (a free online hybrid app wrapper compiler):

1. **Zip the Project Files**:
   * Create a ZIP archive containing the following folder and files:
     * `www/` (folder)
     * `capacitor.config.json` (file)
     * `package.json` (file)
2. **Upload to VoltBuilder**:
   * Open your browser and go to: **[https://volt.build/](https://volt.build/)**
   * Upload your created ZIP file.
   * Select **Android** and click **Build**.
3. **Download your APK**:
   * Once compiled, VoltBuilder will provide a download link or email you the built `.apk` file!
   * Copy the downloaded APK to your Android device and install it.

---

## 💻 Option B: Local Compilation (Requires Java & Android Studio)
If you want to compile and build the APK directly on your laptop, follow these configuration steps:

### 1. Download System Prerequisites
* **Java JDK 17**: Download and install OpenJDK 17 from [Adoptium Temurin](https://adoptium.net/temurin/releases/).
* **Android Studio**: Download and install [Android Studio](https://developer.android.com/studio). During installation, make sure to install the Android SDK and command-line tools.

### 2. Configure Environment Variables
Add the following system environment variables on Windows:
* Set `JAVA_HOME` to your JDK installation path (e.g. `C:\Program Files\Eclipse Adoptium\jdk-17...`).
* Set `ANDROID_HOME` to your Android SDK path (e.g. `C:\Users\HP\AppData\Local\Android\Sdk`).
* Append `%ANDROID_HOME%\platform-tools` and `%ANDROID_HOME%\cmdline-tools\latest\bin` to your system `PATH`.

### 3. Open and Build Project
Open a command prompt or PowerShell in your `D:\nri-aiml-portal` folder and run:

1. **Synchronize Web Assets**:
   ```bash
   npx cap sync
   ```
2. **Open in Android Studio**:
   ```bash
   npx cap open android
   ```
   *(This will automatically open the project in Android Studio)*.
3. **Compile the APK**:
   * Inside Android Studio, wait for the Gradle sync to finish.
   * Go to the top menu: **Build** $\rightarrow$ **Build Bundle(s) / APK(s)** $\rightarrow$ **Build APK(s)**.
   * Once finished, the APK will be generated locally at:
     `D:\nri-aiml-portal\android\app\build\outputs\apk\debug\app-debug.apk`
