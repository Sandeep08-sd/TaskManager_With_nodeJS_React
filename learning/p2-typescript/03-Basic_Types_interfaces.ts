// 1. Primitives & Type Inference
let userName = "Alex"; // Inferred as 'string'
let age: number = 28;  // Explicitly annotated 'number'
let isActive = true;   // Inferred as 'boolean'
console.log("1. Primitives:", { userName, age, isActive });

// 2. 'let' vs 'const' Literals
const mutableRole = "editor";            // Widened to 'string'
let narrowedRole = "editor" as const;  // Kept as literal '"editor"' even with 'let'
const fixedRole = "admin";             // Literal '"admin"'
console.log("2. Roles:", { mutableRole, narrowedRole, fixedRole });

// 3. Parameter & 'void' Return Annotations
type Role = "admin" | "editor";

function logUserAction(user: string, role: Role, action: string): void {
  console.log(`3. [${role.toUpperCase()}] ${user}: ${action}`);
}

logUserAction(userName, fixedRole, "Logged in");
logUserAction(userName, narrowedRole, "Edited draft");
// logUserAction(userName, mutableRole, "Failed"); // Compile-time error: 'string' is not assignable to 'Role'

// 4. 'never' (throws or enforces exhaustive switch branches)
function throwCriticalError(message: string): never {
  throw new Error(`CRITICAL: ${message}`);
}

function getPermissions(role: Role): string {
  switch (role) {
    case "admin":
      return "read, write, delete";
    case "editor":
      return "read, write";
    default: {
      const unreachable: never = role;
      return throwCriticalError(`Unhandled role: ${unreachable}`);
    }
  }
}
//
console.log("04---- Permissoins :- ",getPermissions(mutableRole));
console.log("4. Permissions:", getPermissions(fixedRole));

// 5. Narrowing 'unknown' safely (object property + function check)
let looseData: unknown = { name: "Alex" };

if (
  typeof looseData === "object" &&
  looseData !== null &&
  "nonExistentMethod" in looseData &&
  typeof looseData.nonExistentMethod === "function"
) {
  looseData.nonExistentMethod();
} else {
  console.log("5a. Skipped missing method safely on:", looseData);
}

// Same guard succeeds when the method actually exists
const validData: unknown = {
  nonExistentMethod: () => console.log("5b. Method exists and ran safely!"),
};

if (
  typeof validData === "object" &&
  validData !== null &&
  "nonExistentMethod" in validData &&
  typeof validData.nonExistentMethod === "function"
) {
  validData.nonExistentMethod();
}
