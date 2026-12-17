// exported data types
export const TYPES=[ "Epic", "Feature", "UserStory", "Task", "Bug"];
export const STATES=["New", "Active", "Resolved", "Closed","Fixed","Removed"];
export const PRIORITY=[{1:'Criticle'},{2:"High"},{3:"Medium",4:'Low'}];
export const WORKITMES = [
  {
    id: "01",
    title: "Create theme service",
    type: "Task",
    state: "New",
    Priority: "1",
    Points: "5",
    assignee: "sandeep@gmail.com",
    tags: ["ui", "reusable"]
  },
  {
    id: "02",
    title: "Create new detailList",
    type: "UserStory",
    state: "Active",
    Priority: "2",
    Points: "3",
    assignee: "john@gmail.com",
    tags: ["ui", "component"]
  },
  {
    id: "03",
    title: "Create reusable buttons",
    type: "Feature",
    state: "New",
    Priority: "1",
    Points: "5",
    assignee: "priya@gmail.com",
    tags: ["ui", "reusable"]
  },
  {
    id: "04",
    title: "Fix login validation issue",
    type: "Bug",
    state: "Active",
    Priority: "1",
    Points: "2",
    assignee: "rahul@gmail.com",
    tags: ["authentication", "bug"]
  },
  {
    id: "05",
    title: "Implement dashboard layout",
    type: "Feature",
    state: "New",
    Priority: "2",
    Points: "8",
    assignee: "sandeep@gmail.com",
    tags: ["dashboard", "ui"]
  },
  {
    id: "06",
    title: "Add API error handling",
    type: "Task",
    state: "Resolved",
    Priority: "2",
    Points: "3",
    assignee: "alex@gmail.com",
    tags: ["api", "backend"]
  },
  {
    id: "07",
    title: "Fix responsive navigation menu",
    type: "Bug",
    state: "Active",
    Priority: "1",
    Points: "0",
    assignee: "priya@gmail.com",
    tags: ["responsive", "navigation"]
  },
  {
    id: "08",
    title: "Create reusable modal component",
    type: "Feature",
    state: "New",
    Priority: "3",
    Points: "5",
    assignee: "john@gmail.com",
    tags: ["ui", "modal"]
  },
  {
    id: "09",
    title: "Optimize application performance",
    type: "Task",
    state: "Closed",
    Priority: "2",
    Points: "8",
    assignee: "rahul@gmail.com",
    tags: ["performance", "optimization"]
  },
  {
    id: "10",
    title: "Implement user profile page",
    type: "Epic",
    state: "Active",
    Priority: "1",
    Points: "5",
    assignee: "alex@gmail.com",
    tags: ["profile", "ui"]
  }
];
