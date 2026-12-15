// Primitives

let a= 12;
let b= 19;
console.log("A+B=",a+b)
const str1 ='Hello'
let str2 = "Sandeep"
console.log(str1+str2)
let yy;
console.log(yy)
// Reference 
//1- Object
const admin ={
    name:"Sandeep",role:"admin",isAuth: true
}
/*admin.forEach((element) => {
   console.log("\n"+element) 
});*/
console.log(admin.role)
Object.values(admin).forEach((element) => {
    console.log(element)
});
let arr=[10,19,101,"sandeep"];
for(let i=0;i<arr.length;i++){
    console.log(arr[i])
}
//let nums = 100;
const product=(nums)=>{
    return nums*nums;
};
console.log("Product(Arrow function) "+product(100))
function displaysPriceTotal(price, quality){
    return price*quality;
}
console.log("Total Price= "+displaysPriceTotal(100,5));

// 1. Primitive copy (independent value)
let aa = 5;
let ab = aa;
ab = 10;
console.log({ aa, ab }); // a: 5, b: 10 — 'a' did not change

// 2. Object copy (shared reference)
const x = { state: "Idle" };
const y = x;
y.state = "Active";
console.log({ x, y }); // both have state: "Active" — 'x' changed

// 3. Array copy (shared reference)
const list1 = [1, 2];
const list2 = list1;
list2.push(3);
console.log({ list1, list2 }); // both are [1, 2, 3] — 'list1' changed

// 4. Value vs. reference equality
// { a: 1 } === { a: 1 } is false because they are two separate objects in memory,
// whereas x === y is true because both variables point to the exact same object reference.
//console.log({ aa: 1 } === { aa: 1 }); // false
console.log(x === y); // true

// 5. Passing an object into a function that mutates it
function activate(obj) {
  obj.state = "UpdatedInFn";
}
activate(x);
console.log(x.state); // "UpdatedInFn" — original object changed

// React cares because mutating an existing object/array in place keeps the same reference,
// so React state checks may skip re-rendering unless a new object/array reference is passed.