import {
  addItem,
  updateItem,
  removeItem,
  getById,
  filterBy,
  search,
  totalPoints,
  countByState,
  sortByPriority,
  groupByAssignee,
  formatItem,
  canTransition,
  InvalidTransitionError,
  changeState,
  nextId,
} from "./workItems.js";

import { workItems } from "./data.js";

const beforeSnapshot = JSON.stringify(workItems);

const newItem = {
  id: nextId(workItems), // Uses imported nextId() -> 11
  title: "Implement user profile page edited by kiran",
  type: "Epic",
  state: "Active",
  priority: 1,
  points: 9,
  assignee: "alex@gmail.com",
  tags: ["profile", "ui"],
};

const newChanges = { title: "Create reusable modal component sandeep edited" };
const id = 8; // Numeric ID to match data.js
const criteria = { type: "Epic", state: "Active" }; // Exact match fields
const text = "Button";

const newData1 = addItem(workItems, newItem);
const newData2 = updateItem(workItems, id, newChanges);
const newData3 = removeItem(workItems, id);
const newData4 = getById(workItems, id);
const newData5 = filterBy(workItems, criteria);
const newData6 = search(workItems, text);
const newData7 = totalPoints(workItems);
const newData8 = countByState(workItems);
const newData9 = sortByPriority(workItems);
const newData10 = groupByAssignee(workItems);
const newData11 = formatItem(workItems[3]);

// 1. addItem
console.assert(
  newData1.length === 11 && newData1[10].id === 11,
  "1. addItem failed"
);

// 2. updateItem
console.assert(
  getById(newData2, id)?.title === "Create reusable modal component sandeep edited",
  "2. updateItem failed"
);

// 3. removeItem
console.assert(
  newData3.length === 9 && getById(newData3, id) === undefined,
  "3. removeItem failed"
);

// 4. getById
console.assert(
  newData4?.title === "Create reusable modal component",
  "4. getById failed"
);

// 5. filterBy (exact match on type: "Epic" and state: "Active" -> item 10)
console.assert(
  newData5.length === 1 && newData5[0].id === 10,
  "5. filterBy failed"
);

// 6. search ("Button" -> item 3: "Create reusable buttons")
console.assert(
  newData6.length === 1 && newData6[0].id === 3,
  "6. search failed"
);

// 7. totalPoints
console.assert(newData7 === 44, "7. totalPoints failed");

// 8. countByState
console.assert(
  newData8.Active === 4 && newData8.New === 4 && newData8.Resolved === 1 && newData8.Closed === 1,
  "8. countByState failed"
);

// 9. sortByPriority (Priority 1 id 1 first, Priority 3 id 8 last)
console.assert(
  newData9[0].id === 1 && newData9[newData9.length - 1].id === 8,
  "9. sortByPriority failed"
);

// 10. groupByAssignee
console.assert(
  newData10["sandeep@gmail.com"]?.length === 2,
  "10. groupByAssignee failed"
);

// 11. formatItem
console.assert(
  newData11 === "BUG-004 [Active] P1 Fix login validation issue · Rahul",
  "11. formatItem failed"
);

// 12. Bonus: canTransition (one allowed, one disallowed)
console.assert(
  canTransition("New", "Active") === true,
  "12a. canTransition allowed failed"
);
console.assert(
  canTransition("New", "Closed") === false,
  "12b. canTransition disallowed failed"
);

// 13. Bonus: changeState (valid transition & throwing InvalidTransitionError)
const updatedStateItems = changeState(workItems, 1, "Active");
console.assert(
  getById(updatedStateItems, 1)?.state === "Active",
  "13a. changeState valid transition failed"
);

let threwInvalidTransition = false;
try {
  changeState(workItems, 1, "Closed"); // Invalid: New -> Closed
} catch (e) {
  threwInvalidTransition = e instanceof InvalidTransitionError;
}
console.assert(
  threwInvalidTransition,
  "13b. changeState did not throw InvalidTransitionError"
);

// 14. Bonus: nextId
console.assert(nextId(workItems) === 11, "14a. nextId failed");
console.assert(nextId([]) === 1, "14b. nextId empty array failed");

// Immutability proof
console.assert(
  beforeSnapshot === JSON.stringify(workItems),
  "Immutability failed: workItems was mutated"
);
