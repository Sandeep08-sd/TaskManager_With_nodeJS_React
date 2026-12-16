
"use strict";

// ==========================================
// PART 1: Class, Encapsulation and Error Handling
// ==========================================

class BankAccount {

    // Private field
    #balance = 0;

    constructor(owner, initialBalance = 0) {
        this.owner = owner;
        this.#balance = initialBalance;
    }

    // Instance method
    deposit(amount) {
        if (amount <= 0) {
            throw new Error("Deposit must be positive");
        }

        this.#balance += amount;
        return this.#balance;
    }

    // Getter
    get balance() {
        return this.#balance;
    }

    // Static method
    static createGuestAccount() {
        return new BankAccount("Guest", 0);
    }
}

const acct = new BankAccount("Asha", 500);

acct.deposit(250);

console.log("Balance:", acct.balance);
console.log("Guest:", BankAccount.createGuestAccount().owner);

// Testing an invalid deposit
try {
    acct.deposit(-5);
} catch (e) {
    console.log("Deposit failed:", e.message);
}


// ==========================================
// PART 2: Inheritance and Method Overriding
// ==========================================

// Parent class
class WorkItem {

    constructor(title, type) {
        this.title = title;
        this.type = type;
    }

    describe() {
        return `[${this.type}] ${this.title}`;
    }
}

// Child class
class Bug extends WorkItem {

    constructor(title, severity) {
        super(title, "Bug");
        this.severity = severity;
    }

    // Overriding the parent method
    describe() {
        return `${super.describe()} | Severity: ${this.severity}`;
    }
}

const task = new WorkItem("Create login API", "Task");
const bug = new Bug("Login API returns 500", "High");

console.log(task.describe());
console.log(bug.describe());

console.log("Is Bug a WorkItem?", bug instanceof WorkItem);


// ==========================================
// PART 3: Custom Error
// ==========================================

class NotFoundError extends Error {

    constructor(message) {
        super(message);
        this.name = "NotFoundError";
    }
}

const tickets = [
    { id: 1, title: "Create API" },
    { id: 2, title: "Fix login bug" }
];

function findTicket(id) {
    const ticket = tickets.find(t => t.id === id);

    if (!ticket) {
        throw new NotFoundError(`Ticket ${id} not found`);
    }

    return ticket;
}

try {
    console.log("Found:", findTicket(1));

    console.log(findTicket(10));

} catch (err) {

    if (err instanceof NotFoundError) {
        console.log("Custom error:", err.message);
    } else {
        console.log("Unexpected error:", err.message);
    }

    console.log("Is NotFoundError?", err instanceof NotFoundError);
    console.log("Is Error?", err instanceof Error);
}


// ==========================================
// PART 4: Understanding 'this'
// ==========================================

function getName() {
    return this?.name;
}

const developer = {
    name: "Sandeep",

    getName: getName,

    createArrow: function () {
        return () => getName.call(this);
    }
};

// 1. Called as an object method
console.log("Method:", developer.getName());

// 2. Copied into a separate variable
const copied = developer.getName;

console.log("Copied function:", copied());

// 3. Called through an arrow function
const arrowFunction = developer.createArrow();

console.log("Arrow function:", arrowFunction());

// 4. Extra: Fixing a detached method using bind()
const boundFunction = developer.getName.bind(developer);

console.log("Bound function:", boundFunction());
