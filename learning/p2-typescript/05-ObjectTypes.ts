// P2-05: Object Types in TypeScript


// 1. TYPE ALIAS — Define allowed values

type Role = "ADMIN" | "DEVELOPER" | "TESTER";

type Status = "TODO" | "IN_PROGRESS" | "DONE";

type Priority = "LOW" | "MEDIUM" | "HIGH";


// 2. INTERFACE — Define basic user structure

interface User {
    id: number;
    name: string;
    email: string;
}


// 3. EXTENDS — Inherit properties from User

interface Employee extends User {
    role: Role;
    department: string;
}


// Create an employee

const employee: Employee = {
    id: 101,
    name: "Sandeep",
    email: "sandeep@example.com",
    role: "DEVELOPER",
    department: "Engineering"
};

console.log("Employee:", employee);


// 4. INTERSECTION (&) — Combine multiple types

type BasicTask = {
    taskId: number;
    title: string;
};

type TaskDetails = {
    status: Status;
    priority: Priority;
};

type Assignment = {
    assignedTo: Employee;
};

type Task = BasicTask & TaskDetails & Assignment;


// Create tasks

const tasks: Task[] = [
    {
        taskId: 1,
        title: "Build Login API",
        status: "DONE",
        priority: "HIGH",
        assignedTo: employee
    },
    {
        taskId: 2,
        title: "Create Dashboard",
        status: "IN_PROGRESS",
        priority: "MEDIUM",
        assignedTo: employee
    },
    {
        taskId: 3,
        title: "Write Documentation",
        status: "TODO",
        priority: "LOW",
        assignedTo: employee
    }
];


// 5. EXCESS PROPERTY CHECKS

const newUser: User = {
    id: 102,
    name: "Rahul",
    email: "rahul@example.com"

    // ,salary: 30000
    // Error if uncommented: salary is not defined in User
};


// 6. STRUCTURAL TYPING

function displayUser(user: User): void {
    console.log("\n--- User Details ---");

    console.log("ID:", user.id);
    console.log("Name:", user.name);
    console.log("Email:", user.email);

    // console.log(user.role);
    // Error: role is not declared in User
}

displayUser(employee); // Allowed

displayUser(newUser);  // Allowed


// 7. RECORD — Role-based permissions

const permissions: Record<Role, string[]> = {
    ADMIN: ["CREATE", "READ", "UPDATE", "DELETE"],
    DEVELOPER: ["READ", "UPDATE"],
    TESTER: ["READ"]
};

console.log("\n--- Employee Permissions ---");

console.log(permissions[employee.role]);


// 8. RECORD — Count tasks based on status

const taskCounts: Record<Status, number> = {
    TODO: 0,
    IN_PROGRESS: 0,
    DONE: 0
};

tasks.forEach((task) => {
    taskCounts[task.status]++;
});

console.log("\n--- Task Summary ---");

console.log(taskCounts);


// 9. Display assigned tasks

console.log("\n--- Assigned Tasks ---");

tasks.forEach((task) => {
    console.log(
        `${task.title} | ${task.status} | ` +
        `${task.priority} | ${task.assignedTo.name}`
    );
});