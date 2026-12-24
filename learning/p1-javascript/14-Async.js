// P1-14: Promises, Async/Await and Error Handling


// 1. Creating a Promise

function fakeDownload(fileName, shouldFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject(
                    new Error(
                        `Network drop while downloading ${fileName}`
                    )
                );
            } else {
                resolve(`Downloaded ${fileName} (2 MB)`);
            }
        }, 500);
    });
}


// 2. Async/Await with try, catch and finally

async function runDownloads() {
    console.log("\n--- Async/Await and Error Handling ---");

    try {
        console.log("Starting download...");

        const result1 = await fakeDownload("notes.pdf", false);
        console.log(result1);

        const result2 = await fakeDownload("video.mp4", true);

        // Skipped because the Promise above rejects.
        console.log(result2);

    } catch (error) {
        console.log("Caught error cleanly:", error.message);

    } finally {
        console.log("Cleanup / spinner hidden.");
    }
}


// 3. Promise chaining using .then(), .catch() and .finally()

function runPromiseChaining() {
    console.log("\n--- Promise Chaining ---");

    return fakeDownload("document.pdf", false)

        .then(result => {
            console.log(result);
        })

        .catch(error => {
            console.log("Download failed:", error.message);
        })

        .finally(() => {
            console.log("Promise operation completed.");
        });
}


// 4. Sequential execution

async function sequentialDownloads() {
    console.log("\n--- Sequential Downloads ---");

    console.time("seq");

    try {
        const file1 = await fakeDownload("file1.pdf", false);
        console.log(file1);

        const file2 = await fakeDownload("file2.pdf", false);
        console.log(file2);

        const file3 = await fakeDownload("file3.pdf", false);
        console.log(file3);

    } catch (error) {
        console.log("Sequential download failed:", error.message);

    } finally {
        console.timeEnd("seq");
    }
}


// 5. Concurrent downloads using Promise.all()

async function parallelDownloads() {
    console.log("\n--- Parallel Downloads ---");

    console.time("parallel");

    try {
        const results = await Promise.all([
            fakeDownload("file1.pdf", false),
            fakeDownload("file2.pdf", false),
            fakeDownload("file3.pdf", false)
        ]);

        // Promise.all returns results in the input order.
        results.forEach(result => {
            console.log(result);
        });

    } catch (error) {
        console.log("Parallel download failed:", error.message);

    } finally {
        console.timeEnd("parallel");
    }
}


// 6. Error handling with Promise.all()

async function parallelDownloadsWithError() {
    console.log("\n--- Promise.all Error Handling ---");

    try {
        const results = await Promise.all([
            fakeDownload("report.pdf", false),
            fakeDownload("video.mp4", true),
            fakeDownload("image.png", false)
        ]);

        console.log(results);

    } catch (error) {
        console.log("Promise.all rejected:", error.message);

        // Promise.all rejects if any input Promise rejects.
        // It does not automatically cancel other operations.

    } finally {
        console.log("Parallel operation completed.");
    }
}


// 7. Main function
// Execute demonstrations in order to avoid overlapping timers.

async function main() {
    await runDownloads();

    await runPromiseChaining();

    await sequentialDownloads();

    await parallelDownloads();

    await parallelDownloadsWithError();

    await fetchItemSummay("Bug-08")
    .then((summary)=>{
            console.log(`Final Summary ${summary}`)
        }) 
    .catch((error)=>{
        console.log(`Error: ${error.message}`); 
    })
    .finally(()=>{
    console.log(`DataBase request finished`);
    });

    console.log("\nAll demonstrations completed.");
}


// 8. Event loop demonstration

main().catch(error => {
    console.error("Unexpected error:", error.message);
});

// Event loop: await suspends the async function, allowing
// synchronous code to continue while the download is pending.

console.log("This logs right away while download is pending.");
// 
//
//Sandeep's promise() calls
function fecthItem(itemID){
    console.log("-------------------")
    console.log(`Fetching items please wait`);
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const db={
                "Bug-07":{id:10109,state:"New",title:"Login Issue"},
                "Bug-08":{id:1021, state:"Active", title:"Button-failure"}
            }
            const item = db[itemID]
            if(item){
                resolve(item);
            }else{
                reject(new Error(`Item ${itemID} not found`));
            }
        },2000);
    })
}
async function fetchItemSummay(itemId){
    const summary = await fecthItem(itemId)
    .then((item)=>{
        console.log(`Raw item recieved : ${item.id}`)
        return `${item.state} (${item.title})`;
    })
    .then((text)=> text.toUpperCase())
    return summary;
}


