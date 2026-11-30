// KLORY APP SETTINGS

const appName = "KLORY";
const appVersion = "1.0.3";
const apkFile = "Klory.apk";

// SHOW APP NAME

document.getElementById("appName").textContent =
  appName;

// SHOW APP VERSION

document.getElementById("appVersion").textContent =
  "Version " + appVersion;

// GET REAL APK FILE SIZE

async function getAPKSize() {

  const sizeElement =
    document.getElementById("appSize");

  try {

    const response = await fetch(apkFile, {
      method: "HEAD",
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("APK not found");
    }

    const fileSize =
      response.headers.get("content-length");

    if (!fileSize) {
      throw new Error("File size unavailable");
    }

    const sizeMB =
      (Number(fileSize) / (1024 * 1024)).toFixed(2);

    sizeElement.textContent =
      sizeMB + " MB • APK";

  } catch (error) {

    sizeElement.textContent =
      "APK size unavailable";

    console.error(error);

  }

}

// RUN

getAPKSize();

console.log("KLORY Website Loaded!");
