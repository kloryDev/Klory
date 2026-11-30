const appName = "KLORY";
const appVersion = "1.0.3";
const apkFile = "Klory.apk";

// APP NAME
document.getElementById("appName").textContent = appName;

// APP VERSION
document.getElementById("appVersion").textContent =
  "Version " + appVersion;

// APK DOWNLOAD LINK
document.getElementById("apkDownload").href = apkFile;
