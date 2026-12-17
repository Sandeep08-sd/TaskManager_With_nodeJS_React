// Arrays
const arrays1 =[1,2,3,4,5,6,7,"Hello",'A']
console.log(arrays1.length)
console.log(arrays1)
console.log(typeof(arrays1[8]))
arrays1.push("HelloWorld")
console.log(arrays1)
console.log(arrays1.splice(2,4,23,67,98))
console.log(arrays1)
console.log(arrays1.sort((a,b)=>b-a))
console.log("Printing using for()  :-")
for(let i=0;i<arrays1.length-2;i++){
    console.log(arrays1[i])
}
console.log("Printing using for ...of :-")
for(let elements of arrays1){
    console.log(elements)
}
console.log("Printing using ofEach() .. :-")
arrays1.forEach((els,index)=>{
    console.log(index , els)
})

let arr =[10,20,30,40,50,60]
console.log("Is array contain 100 ",arr.includes(100))
console.log("Is array contain 40 ",arr.includes(40))
console.log("Index of 30 is ",arr.indexOf(30))
console.log("Index of 100 is ",arr.indexOf(100))
/*console.log("Find greater than 55 ",arr.find((els,index)=>(els>50),{
    console.log("is ",els," at ", index)
 }))*/
console.log("Using map()   ... ",arr.map((els)=>els*2))
console.log(arr)
// using filter()
console.log("Using filters .... :- ",arr.filter((nums)=>nums%3==0))
let reduces = arr.reduce((sums,num)=> sums-num, 0   )
const arrayList =[
  {id:1,title:"A",num:1010},
  {id:2,title:"B",num:1011},
  {id:3,title:"C",num:1020}
]
function removeItems(arrs,id=0){
  if(!arrs.some((items)=>items.id===id)){
    console.log(`Not found any item tagged with id ${id}`)
    return arrs;
  }
  return arrs.filter((item)=>item.id!==id);
}
console.log("Before filter():- ",arrayList)
console.log("Checking filter() removed an item matches id: ",removeItems(arrayList,10))
console.log("Using reduce():- ",reduces)
const arr2 =[90,30,89,92,45,59]
console.log("Using find() ", arr2.find(els=>els>30))
console.log(arr2)
console.log("Using every() :-  ", arr2.every(els=>els >=35))
console.log("Using some() :- ",arr2.some(ele => ele >90))
console.log("Using findIndex() :- ",arr2.findIndex(els=>els>90))

// Using sort and reduce

const scores = [10, 1, 5];

// 1. reduce to sum numbers (named 'total')
const total = scores.reduce((acc, n) => acc + n, 0);
console.log(total); // 16

// 2. reduce to count by a boolean property ('sold')
const items = [
  { name: "Book", sold: true },
  { name: "Pen", sold: false },
  { name: "Lamp", sold: true },
];
const soldCounts = items.reduce((acc, item) => {
  acc[item.sold] = (acc[item.sold] || 0) + 1;
  return acc;
}, {});
console.log(soldCounts); // { true: 2, false: 1 }

// 3. Default sort vs. numeric ascending/descending
console.log([...scores].sort()); // [1, 10, 5] — string order bug!
console.log([...scores].sort((a, b) => a - b)); // [1, 5, 10] — ascending
console.log([...scores].sort((a, b) => b - a)); // [10, 5, 1] — descending

// 4. Sort objects by numeric price and string name with localeCompare
const products = [
  { name: "Banana", price: 30 },
  { name: "apple", price: 50 },
  { name: "Cherry", price: 20 },
];
const byPriceAsc = [...products].sort((a, b) => a.price - b.price);
const byName = [...products].sort((a, b) => a.name.localeCompare(b.name));
console.log({ byPriceAsc, byName });

// 5. Prove sort() mutates original, then avoid mutation
const raw = [3, 1, 2];
raw.sort((a, b) => a - b);
console.log(raw); // [1, 2, 3] — mutated!

const safeSorted = raw.toSorted((a, b) => b - a);
console.log({ raw, safeSorted }); // raw stays [1, 2, 3], safeSorted is [3, 2, 1]
 