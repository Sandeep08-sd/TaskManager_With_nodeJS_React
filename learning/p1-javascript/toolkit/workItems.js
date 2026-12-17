
export function addItem(items, newItem) {
  return [...items, newItem];
}
// Updating the item in the workItems
export function updateItem(items, id, newChanges){
    const newUpdatedItem=items.map((m)=>{
        if(m.id === id){
           return {...m,...newChanges}
        }
        return m;
    })
    return newUpdatedItem;
}

// Removing an items
export function removeItem(items,id){
    const removedItemList = items.filter((item)=>item.id !==id);
   return removedItemList;
}
// getting elements by ID
export function getById(items, id){
    const foundItem = items.find((item)=>item.id===id)
    return foundItem;   
}
// 

export function filterBy(items, criteria) {
  // 1. If criteria is missing/null, return a copy of all items
  if (!criteria) {return [...items]};

  const keys = Object.keys(criteria);
  // 2. If criteria is an empty object {}, return all items
  if (keys.length === 0) return [...items];

  return items.filter((fData) => {
    // 3. Every key in criteria must match the item
    return keys.every((key) => {
      const filterValue = criteria[key];

      // Ignore empty filter values like "" or null/undefined
      if (filterValue === "" || filterValue == null) return true;

      const itemValue = fData[key];
      if (itemValue == null) return false;

      // Case-insensitive partial match (e.g., "Button" matches "Create reusable buttons")
      return fData[key] === criteria[key]
    });
  });
}


//Serching item
export function search(items, text) {

    const searchText = text.trim().toLowerCase();

    return items.filter((item) =>
        item.title.toLowerCase().includes(searchText) ||
        item.tags.some((tag) =>
            tag.toLowerCase().includes(searchText)
        )
    );
}

// 7-Sum of points
export function totalpoints(items) {
  return items.reduce((sum, item) => {
    const points = item.points;
    return sum + (Number.isNaN(points) ? 0 : points);
  }, 0);
}

 // 8-Counting states
 export function countByState(items){
    return items.reduce((acc,item)=>{
        const stateVal=item?.state;
        if(!acc[stateVal]){
            acc[stateVal]=0;
        }
        acc[stateVal]= acc[stateVal] + 1;

        return acc
    },{})
 }
 //9- Sort by priority
 export function sortBypriority(items){
    const sortedArray1=[...items].sort((a,b)=>{ 
        const priorityDiff=a.priority - b.priority
        if(priorityDiff !== 0){
            return priorityDiff;
        }

       return a.id - b.id;
    }
);
return sortedArray1;    
 }
//  --------------

export const groupByAssignee = (items) => {
  return items.reduce((acc, item) => {
    const assignee = item?.assignee || "Unassigned";
    
    // Create an empty array for this assignee if it doesn't exist yet
    if (!acc[assignee]) {
      acc[assignee] = [];
    }
    
    // Push the current item into their array
    acc[assignee].push(item);
    return acc;
  }, {});
};

//padStart
export function formatItem(item) {
  const type = item.type.toUpperCase();
  const id = String(item.id).padStart(3, "0");
  const namePart = item?.assignee?.split("@")[0] || "Unassigned";
  const assignee = namePart.charAt(0).toUpperCase() + namePart.slice(1);

  return `${type}-${id} [${item.state}] P${item.priority} ${item.title} · ${assignee}`;
}

// ========================

// Custom Error for Bonus 13
export class InvalidTransitionError extends Error {
  constructor(from, to) {
    super(`Cannot transition from "${from}" to "${to}"`);
    this.name = "InvalidTransitionError";
    this.from = from;
    this.to = to;
  }
}

// Bonus 12: Check if a state transition is allowed
export function canTransition(from, to) {
  const allowedTransitions = {
    New: ["Active"],
    Active: ["Resolved", "New"],
    Resolved: ["Closed", "Active"],
    Closed: [],
  };

  return allowedTransitions[from]?.includes(to) ?? false;
}

// Bonus 13: Immutably update state or throw InvalidTransitionError
export function changeState(items, id, newState) {
  const item = getById(items, id);
  if (!item) {
    throw new Error(`Work item with id "${id}" not found`);
  }

  if (!canTransition(item.state, newState)) {
    throw new InvalidTransitionError(item.state, newState);
  }

  return updateItem(items, id, { state: newState });
}

// Bonus 14: Calculate highest numeric id + 1 (returns 1 if array is empty)
export function nextId(items) {
  if (!items || items.length === 0) {
    return 1;
  }

  const maxId = Math.max(...items.map((item) => Number(item.id)));
  return maxId + 1;
}
