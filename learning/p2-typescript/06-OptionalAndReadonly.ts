// P2-06: Optional and Readonly Properties

interface Task {

    // 1. Readonly properties
    readonly id: number;
    readonly createdAt: string;

    // 2. Required property
    title: string;

    // 3. Optional property
    description?: string;

    // 4. Required property allowing undefined
    deadline: string | undefined;

    // 5. Required property allowing null
    assignedTo: string | null;

    // 6. Shallow readonly object
    readonly metadata: {
        priority: string;
        status: string;
    };

    // 7. Readonly property and readonly array
    readonly tags: readonly string[];
}


// Create a task

const task: Task = {
    id: 101,
    createdAt: "2026-12-23",
    title: "Build Login REST API",
    deadline: undefined,
    assignedTo: null,

    metadata: {
        priority: "HIGH",
        status: "TODO"
    },

    tags: ["Backend", "Java", "Spring Boot"]
};


// Display task details

function displayTask(item: Task): void {

    console.log("\n--- Task Details ---");

    console.log("ID:", item.id);

    console.log("Title:", item.title);

    console.log(
        "Description:",
        item.description ?? "No description provided"
    );

    console.log(
        "Deadline:",
        item.deadline ?? "Not decided"
    );

    console.log(
        "Assigned To:",
        item.assignedTo ?? "Unassigned"
    );

    console.log("Priority:", item.metadata.priority);

    console.log("Status:", item.metadata.status);

    console.log("Tags:", item.tags.join(", "));
}


// Before updating

displayTask(task);


// Check property existence

console.log("\n--- Property Checks ---");

console.log("description" in task);

console.log("deadline" in task);

console.log("assignedTo" in task);


// JSON serialization

console.log("\n--- JSON Data ---");

console.log(JSON.stringify(task, null, 2));


// Update mutable properties

task.title = "Build Secure Login REST API";

task.description = "Implement Spring Security";

task.deadline = "2026-12-30";

task.assignedTo = "Sandeep";


// Shallow readonly — Nested properties can change

task.metadata.status = "IN_PROGRESS";

task.metadata.priority = "MEDIUM";


// Readonly restrictions

// task.id = 102;                  // Error

// task.createdAt = "2027-01-01";  // Error

// task.tags.push("React");        // Error

// task.tags = [];                 // Error

// task.metadata = {               // Error
//     priority: "LOW",
//     status: "DONE"
// };


// After updating

displayTask(task);


// Optional chaining

console.log(
    "Description in uppercase:",
    task.description?.toUpperCase()
);


// Compile-time vs runtime protection

console.log("\n--- Runtime Check ---");

console.log("Task frozen:", Object.isFrozen(task));

const frozenTask = Object.freeze({ ...task });

console.log(
    "Frozen task:",
    Object.isFrozen(frozenTask)
);

console.log(
    "Nested metadata frozen:",
    Object.isFrozen(frozenTask.metadata)
);