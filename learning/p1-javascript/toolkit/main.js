import {
  addItem,
  updateItem,
  removeItem,
  getById,
  filterBy,
  search,
  totalpoints,
  countByState,
  sortBypriority,
  groupByAssignee,
  formatItem,
} from "./workItems.js";

import { workItems } from "./data.js";

// 1. Immutability Proof (Before snapshot)
const beforeSnapshot = JSON.stringify(workItems);

// Bonus #14 logic: Calculate next sequential ID (10 + 1 = 11) and use numeric priority/points
const nextId = Math.max(0, ...workItems.map((item) => Number(item.id))) + 1;

const newItem = {
  id: nextId, // 11 (follows "10")
  title: "Implement user profile page edited by kiran",
  type: "Epic",
  state: "Active",
  priority: 1, // Number instead of string
  points: 9,   // Number instead of string
  assignee: "alex@gmail.com",
  tags: ["profile", "ui"],
};

const newChanges = { title: "Create reusable modal component sandeep edited" };
const id = "08"; // Match the string ID format in your data ("08" or 8 depending on your data.js)
const criteria = { type: "Epic", title: "Implement" };
const text = "Button";

// Run all 11 toolkit functions
const newData1 = addItem(workItems, newItem);
const newData2 = updateItem(workItems, id, newChanges);
const newData3 = removeItem(workItems, id);
const newData4 = getById(workItems, id);
const newData5 = filterBy(workItems, criteria);
const newData6 = search(workItems, text);
const newData7 = totalpoints(workItems);
const newData8 = countByState(workItems);
const newData9 = sortBypriority(workItems);
const newData10 = groupByAssignee(workItems);
const newData11 = formatItem(workItems[3]);

// --- ASSERTS (Silence = All tests pass!) ---

// 1. addItem: 10 items + 1 new item = 11 items, last item has id 11
console.assert(
  newData1.length === 11 && newData1[10].id === 11,
  "1. addItem failed: expected length 11 with last id 11"
);

// 2. updateItem: item 08 gets the updated title
console.assert(
  getById(newData2, id)?.title === "Create reusable modal component sandeep edited",
  "2. updateItem failed: title was not updated"
);

// 3. removeItem: 10 items - 1 removed = 9 items, and item 08 is gone
console.assert(
  newData3.length === 9 && getById(newData3, id) === undefined,
  "3. removeItem failed: expected length 9 without id 08"
);

// 4. getById: finds "Create reusable modal component"
console.assert(
  newData4?.title === "Create reusable modal component",
  "4. getById failed: did not return item 08"
);

// 5. filterBy: only item "10" ("Implement user profile page") is both Epic and matches "Implement"
console.assert(
  newData5.length === 1 && String(newData5[0].id) === "10",
  "5. filterBy failed: expected only item 10"
);

// 6. search: only item "03" ("Create reusable buttons") matches "Button"
console.assert(
  newData6.length === 1 && String(newData6[0].id) === "03",
  "6. search failed: expected only item 03"
);

// 7. totalpoints: 5 + 3 + 5 + 2 + 8 + 3 + 0 + 5 + 8 + 5 = 44
console.assert(
  newData7 === 44,
  `7. totalpoints failed: expected 44, got ${newData7}`
);

// 8. countByState: Active appears 4 times (items 02, 04, 07, 10)
console.assert(
  newData8.Active === 4 && newData8.New === 4 && newData8.Resolved === 1 && newData8.Closed === 1,
  "8. countByState failed: expected { Active: 4, New: 4, Resolved: 1, Closed: 1 }"
);

// 9. sortBypriority: Priority 1 items come first ("01", "03", "04", "07", "10"), Priority 3 ("08") is last
console.assert(
  String(newData9[0].id) === "01" && String(newData9[newData9.length - 1].id) === "08",
  "9. sortBypriority failed: expected id 01 first and id 08 last"
);

// 10. groupByAssignee: sandeep@gmail.com has 2 items ("01" and "05")
console.assert(
  newData10["sandeep@gmail.com"]?.length === 2,
  "10. groupByAssignee failed: expected 2 items for sandeep@gmail.com"
);

// 11. formatItem: formats workItems[3] (id "04", Bug, Active, P1, Rahul)
console.assert(
  newData11 === "BUG-004 [Active] P1 Fix login validation issue · Rahul",
  `11. formatItem failed: got "${newData11}"`
);

// 12. Immutability Proof (After snapshot must match Before snapshot)
const afterSnapshot = JSON.stringify(workItems);
console.assert(
  beforeSnapshot === afterSnapshot,
  "Immutability failed: original workItems array was mutated!"
);
