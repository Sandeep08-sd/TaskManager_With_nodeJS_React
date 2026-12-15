async function fetchUser(userId) {
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

    // IMPORTANT: fetch does NOT throw on 404 or 500!
    console.log("Status:", response.status, "| ok:", response.ok);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // response.json() is also async and parses JSON text into a JS object/array
    const data = await response.json();
    console.log("User name:", data.name);
  } catch (err) {
    console.log("Handled failure:", err.message);
  }
}

// Suppose user 9999 returns HTTP 404:
// 1. await fetch(...) resolves (does NOT jump to catch by itself).
// 2. response.ok is false and response.status is 404.
// 3. Our 'if (!response.ok)' check throws an Error, which jumps to catch!
fetchUser(9999);