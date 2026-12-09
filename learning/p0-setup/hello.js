console.log(`Hello ${name}, Node version is ${process.version}`);
var name="kiran";
console.log('edieted by me');

// Buggy: all 3 timeouts share the SAME `i`, which ends up as 3
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("var loop i:", i); // Prints 3, 3, 3
  }, 100);
}

// Fixed: `let` creates a fresh `j` binding for each loop iteration
for (let j = 0; j < 3; j++) {
  setTimeout(() => {
    console.log("let loop j:", j); // Prints 0, 1, 2
  }, 100);
}