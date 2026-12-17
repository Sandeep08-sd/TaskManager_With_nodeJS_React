// exported data types
export const TYPES=[ "Epic", "Feature", "UserStory", "Task", "Bug"];
export const STATES=["New", "Active", "Resolved", "Closed","Fixed","Removed"];
export const PRIORITY  ={1:'Critical',2:"High",3:"Medium",4:'Low'};
export const workItems = [
  {
    id: 1,
    title: "Create theme service",
    type: "Task",
    state: "New",
    priority : 1,
    points: 5,
    assignee: "sandeep@gmail.com",
    tags: ["ui", "reusable"]
  },
  {
    id: 2,
    title: "Create new detailList",
    type: "UserStory",
    state: "Active",
    priority : 2,
    points: 3,
    assignee: "john@gmail.com",
    tags: ["ui", "component"],
    // CompletionDate:"24/12/2026",
    // CreatedDate:"01/12/2026"
  },
  {
    id: 3,
    title: "Create reusable buttons",
    type: "Feature",
    state: "New",
    priority : 1,
    points: 5,
    assignee: "priya@gmail.com",
    tags: ["ui", "reusable"]
  },
  {
    id: 4,
    title: "Fix login validation issue",
    type: "Bug",
    state: "Active",
    priority : 1,
    points: 2,
    assignee: "rahul@gmail.com",
    tags: ["authentication", "bug"]
  },
  {
    id: 5,
    title: "Implement dashboard layout",
    type: "Feature",
    state: "New",
    priority : 2,
    points: 8,
    assignee: "sandeep@gmail.com",
    tags: ["dashboard", "ui"]
  },
  {
    id: 6,
    title: "Add API error handling",
    type: "Task",
    state: "Resolved",
    priority : 2,
    points: 3,
    assignee: "",
    tags: ["api", "backend"]
  },
  {
    id: 7,
    title: "Fix responsive navigation menu",
    type: "Bug",
    state: "Active",
    priority : 1,
    points: 0,
    assignee: "priya@gmail.com",
    tags: ["responsive", "navigation"]
  },
  {
    id: 8,
    title: "Create reusable modal component",
    type: "Feature",
    state: "New",
    priority : 3,
    points: 5,
    assignee: "",
    tags: ["ui", "modal"]
  },
  {
    id: 9,
    title: "Optimize application performance",
    type: "Task",
    state: "Closed",
    priority : 2,
    points: 8,
    assignee: "rahul@gmail.com",
    tags: ["performance", "optimization"]
  },
  {
    id: 10,
    title: "Implement user profile page",
    type: "Epic",
    state: "Active",
    priority : 1,
    points: 5,
    assignee: "alex@gmail.com",
    tags: ["profile", "ui"]
  }
];
