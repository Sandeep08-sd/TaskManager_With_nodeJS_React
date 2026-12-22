// 1. Standard & Readonly Arrays
const scores: number[] = [85, 92];
scores.push(98); // Allowed: mutable array
console.log("1. scores:", scores);

const fixedTags: readonly string[] = ["ts", "js", "node"];
// ReadonlyArray<string> is the exact same type written in generic form
const moreFixedTags: ReadonlyArray<string> = ["api", "db"];
// fixedTags.push("react"); // Compile-time error: 'push' does not exist on readonly string[]
// To "update" a readonly array, create a new copy with spread (...)
const updatedTags = [...fixedTags, "react"];
console.log("1b. fixedTags:", fixedTags, "| moreFixedTags:", moreFixedTags);
console.log("1c. updatedTags (new copy):", updatedTags);

// 2. Union Arrays (mixed types allowed)
const mixedIds: (string | number | null | undefined)[] = [
  "USR-1",
  402,
  null,
  "USR-3",
  undefined,
  909,
];
console.log("2. mixedIds:", mixedIds);

// 3. Filter Type Guards (narrowing union arrays)
// Custom type predicate: `item is string`
const stringIdsOnly = mixedIds.filter(
  (item): item is string => typeof item === "string"
);
console.log("3a. stringIdsOnly:", stringIdsOnly);

// Extra concept: removing null and undefined cleanly with a generic type guard
function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}
const definedIds = mixedIds.filter(isDefined); // Type is (string | number)[]
console.log("3b. definedIds (no null/undefined):", definedIds);

// 4. Named, Optional, Readonly, and Rest Tuples
// Optional element (`detail?`) must come after required elements
type HttpResponse = readonly [
  statusCode: number,
  message: string,
  isSuccess: boolean,
  detail?: string
];

const okResponse: HttpResponse = [200, "OK", true];
const errorResponse: HttpResponse = [404, "Not Found", false, "Missing user"];
const [statusCode, message, isSuccess, detail] = okResponse;
console.log("4a. destructured okResponse:", { statusCode, message, isSuccess, detail });
console.log("4b. errorResponse:", errorResponse);

// Rest element in a tuple: first item is a label, remaining items are numbers
type ScoreRow = [player: string, ...rounds: number[]];
const playerRow: ScoreRow = ["Sam", 10, 20, 15];
console.log("4c. playerRow:", playerRow);

// 5. 'as const' (deeply readonly with exact literal types)
const HTTP_METHODS = ["GET", "POST", "DELETE"] as const;
// Type is: readonly ["GET", "POST", "DELETE"]
type HttpMethod = (typeof HTTP_METHODS)[number]; // "GET" | "POST" | "DELETE"

function sendRequest(method: HttpMethod, url: string): void {
  console.log(`5. Sending ${method} request to ${url}`);
}

console.log("5a. HTTP_METHODS:", HTTP_METHODS);
sendRequest("GET", "/users");
// sendRequest("PATCH", "/users"); // Compile-time error: not in HttpMethod
