
"use strict";

const BASE_URL = "https://jsonplaceholder.typicode.com";


// =============================================
// 1. GET REQUEST - FETCH A SINGLE USER
// =============================================

async function fetchUser(userId) {

    const response = await fetch(
        `${BASE_URL}/users/${userId}`
    );

    // fetch does not automatically throw on 404 or 500
    console.log(
        "Status:", response.status,
        "| ok:", response.ok
    );

    if (!response.ok) {
        throw new Error(
            `HTTP error! Status: ${response.status}`
        );
    }

    // Convert JSON response into a JavaScript object
    const data = await response.json();

    // Return data instead of only printing it
    return data;
}


// =============================================
// 2. GET REQUEST - FETCH ALL USERS
// =============================================

async function fetchUsers() {

    const response = await fetch(`${BASE_URL}/users`);

    if (!response.ok) {
        throw new Error(
            `HTTP error! Status: ${response.status}`
        );
    }

    const data = await response.json();

    return data;
}


// =============================================
// 3. POST REQUEST - CREATE A NEW TODO
// =============================================

async function createTodo(newTodo) {

    const response = await fetch(`${BASE_URL}/todos`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        // Convert JavaScript object into JSON text
        body: JSON.stringify(newTodo)

    });

    console.log("POST status:", response.status);

    if (!response.ok) {
        throw new Error(
            `HTTP error! Status: ${response.status}`
        );
    }

    const data = await response.json();

    return data;
}


// =============================================
// 4. JSON ROUND-TRIP
// =============================================

function demonstrateJSON() {

    const original = {
        id: 1,
        name: "Sandeep",
        active: true,
        createdAt: new Date(),
        middleName: undefined,

        greet() {
            return `Hello, ${this.name}`;
        }
    };

    console.log("\n--- Original Object ---");
    console.log(original);

    // Object -> JSON string
    const text = JSON.stringify(original, null, 2);

    console.log("\n--- JSON String ---");
    console.log(text);

    // JSON string -> JavaScript object
    const restored = JSON.parse(text);

    console.log("\n--- Restored Object ---");
    console.log(restored);

    // Check what was lost
    console.log("\n--- Data Loss Verification ---");

    console.log(
        "Original date is Date:",
        original.createdAt instanceof Date
    );

    console.log(
        "Restored date is Date:",
        restored.createdAt instanceof Date
    );

    console.log(
        "Restored date type:",
        typeof restored.createdAt
    );

    console.log(
        "Original greet type:",
        typeof original.greet
    );

    console.log(
        "Restored greet type:",
        typeof restored.greet
    );

    console.log(
        "Original has middleName:",
        Object.hasOwn(original, "middleName")
    );

    console.log(
        "Restored has middleName:",
        Object.hasOwn(restored, "middleName")
    );

    // Manually restore the Date object
    restored.createdAt = new Date(restored.createdAt);

    console.log(
        "Date after conversion:",
        restored.createdAt instanceof Date
    );
}


// =============================================
// 5. MAIN FUNCTION
// =============================================

async function main() {

    // Successful GET - Single user
    console.log("\n=== GET SINGLE USER ===");

    try {

        const user = await fetchUser(1);

        console.log("User name:", user.name);
        console.log("User email:", user.email);

    } catch (err) {

        console.log("Handled failure:", err.message);

    }


    // Successful GET - All users
    console.log("\n=== GET ALL USERS ===");

    try {

        const users = await fetchUsers();

        console.log("Total users:", users.length);

        // Select users whose city starts with S
        const filteredUsers = users.filter(user =>
            user.address.city.startsWith("S")
        );

        console.log("Matching users:", filteredUsers.length);

        // Extract only the names
        const names = filteredUsers.map(user =>
            user.name
        );

        console.log("Filtered names:", names);

    } catch (err) {

        console.log("Handled failure:", err.message);

    }


    // POST request
    console.log("\n=== CREATE NEW TODO ===");

    try {

        const newTodo = {
            userId: 1,
            title: "Learn JavaScript Fetch and JSON",
            completed: false
        };

        const createdTodo = await createTodo(newTodo);

        console.log("Created Todo:", createdTodo);

    } catch (err) {

        console.log("Handled failure:", err.message);

    }


    // Demonstrate 404 handling
    console.log("\n=== HANDLE 404 ERROR ===");

    try {

        // User 9999 does not exist
        const user = await fetchUser(9999);

        console.log(user);

    } catch (err) {

        console.log("Handled failure:", err.message);

    }

    /*
        1. fetch() resolves with the HTTP response.
        2. response.status is 404.
        3. response.ok is false.
        4. Our condition throws an Error.
        5. The caller's catch block handles the Error.
    */


    // Demonstrate JSON stringify and parse
    console.log("\n=== JSON ROUND-TRIP ===");

    demonstrateJSON();

}


// =============================================
// 6. START APPLICATION
// =============================================

main().catch(err => {

    console.error("Unexpected error:", err.message);

});
