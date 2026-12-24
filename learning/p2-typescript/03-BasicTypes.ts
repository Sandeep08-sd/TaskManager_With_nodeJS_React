// P2-03: Basic Types and Type Inference


// 1. Primitive types and explicit annotations

let taskId: number = 101;

let title: string = "Build Login REST API";

let isCompleted: boolean = false;

let assignedTo: string | null = null;

let deadline: string | undefined = undefined;


// 2. Type inference

let estimatedHours = 8;      // number

let developer = "Sandeep";   // string

let isActive = true;         // boolean


// 3. Let vs const literal types

let priority = "HIGH";       // string

const project = "TaskManager"; // "TaskManager"

priority = "MEDIUM";         // Allowed

// project = "NewProject";   // Error


// 4. Literal union type

type Status = "TODO" | "IN_PROGRESS" | "DONE";

let taskStatus: Status = "TODO";


// 5. Parameter and return type annotations

function calculateRemainingHours(
    totalHours: number,
    completedHours: number
): number {

    return totalHours - completedHours;
}


// 6. Void function

function logMessage(message: string): void {

    console.log(message);
}


// 7. Never function

function throwError(message: string): never {

    throw new Error(message);
}


// 8. Unknown type with validation

function validateTaskId(value: unknown): number {

    if (
        typeof value === "number" &&
        Number.isInteger(value) &&
        value > 0
    ) {
        return value;
    }

    return throwError("Invalid Task ID");
}


// 9. Any type — Demonstration only

let legacyData: any = "Old Task";

legacyData = 100;

console.log("Legacy Data:", legacyData);

// legacyData.toUpperCase();
// Runtime error if executed


// 10. Never for exhaustive checking

function getStatusMessage(status: Status): string {

    switch (status) {

        case "TODO":
            return "Task is pending";

        case "IN_PROGRESS":
            return "Task is being developed";

        case "DONE":
            return "Task completed";

        default:
            const remaining: never = status;

            return throwError(
                `Unhandled status: ${remaining}`
            );
    }
}


// 11. Simulate external API input

const apiTaskId: unknown = 101;


// 12. Execute application

try {

    taskId = validateTaskId(apiTaskId);

    assignedTo = developer;

    taskStatus = "IN_PROGRESS";

    const remainingHours =
        calculateRemainingHours(estimatedHours, 3);

    logMessage("\n--- Task Details ---");

    console.log("Project:", project);

    console.log("Task ID:", taskId);

    console.log("Title:", title);

    console.log("Assigned To:", assignedTo);

    console.log("Active:", isActive);

    console.log("Completed:", isCompleted);

    console.log("Priority:", priority);

    console.log("Deadline:", deadline ?? "Not decided");

    console.log("Estimated Hours:", estimatedHours);

    console.log("Remaining Hours:", remainingHours);

    console.log("Status:", getStatusMessage(taskStatus));

    logMessage("Task processed successfully");

} catch (error: unknown) {

    if (error instanceof Error) {

        console.log("Error:", error.message);

    } else {

        console.log("Unexpected error");
    }
}