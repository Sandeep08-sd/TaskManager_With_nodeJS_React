function fakeDownload(fileName, shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(`Network drop while downloading ${fileName}`));
      } else {
        resolve(`Downloaded ${fileName} (2 MB)`);
      }
    }, 500);
  });
}

async function runDownloads() {
  try {
    console.log("Starting download...");
    const result1 = await fakeDownload("notes.pdf", false);
    console.log(result1); // Runs after 500ms: "Downloaded notes.pdf (2 MB)"

    const result2 = await fakeDownload("video.mp4", true);
    console.log(result2); // Skipped because the line above rejected!
  } catch (error) {
    console.log("Caught error cleanly:", error.message);
    // Output: "Caught error cleanly: Network drop while downloading video.mp4"
  } finally {
    console.log("Cleanup / spinner hidden.");
  }
}

runDownloads();
console.log("This logs right away while download is pending.");