//Destructuring in JS
const colors= ["red","green","blue"]
console.log("Before Destructuring: ",colors)
const [r1,g1,b1] = colors
console.log(g1)
console.log(b1)
console.log(r1)
const objs = {
    name :"Sandeep",
    role :"Admin",
    id :12930,
    DOJ :"10/29/2024"
}
const {role:role1,id:ids} = objs;
console.log(role1)
console.log(ids)