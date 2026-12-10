// Object and its operations
let objs = {
    name: "Sandeep",
    role: "Admin",
    access: true,
    id: 12800
}
console.log(objs["role"]);
console.log(objs.access);
console.log("Before adding : ",objs)
objs.age=30
console.log(objs)
delete objs.age
console.log(objs)
//updating or changing objects
objs.id=12801
console.log("After Changing: ",objs)
let intro= function(){
 return `Hi this is ${this.name} and my role is ${this.role}`   
}
objs.introduction = intro;
console.log("After adding function ",objs);
console.log(objs.introduction())
// Array Basics
let arrays =[1,2,3,4,5]
console.log(arrays)
arrays.push(100)
console.log(arrays)
arrays.pop()
console.log(arrays)
console.log(arrays.unshift(100))
console.log(arrays)
const arrays1 = arrays.map((price)=> price-0.1)

