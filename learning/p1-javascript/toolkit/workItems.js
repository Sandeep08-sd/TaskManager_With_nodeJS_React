import WORKITMES from "./data";

function addItem(items, newItem) {
  return [...items, newItem];
}
// Updating the item in the workItems
function updateItem(items, id, newChanges){
    const newUpdatedItem=items.map((m)=>{
        if(m.id == id){
           return {...m,...newChanges}
        }
        return m;
    })
    return newUpdatedItem;
}

// Removing an items
function removeItem(items,id){
    const removedItemList = items.filter((item)=>item.id!==id);
}
