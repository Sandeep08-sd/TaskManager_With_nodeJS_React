// Primitives

let a= 12;
let b= 19;
console.log("A+B=",a+b)
const str1 ='Hello'
let str2 = "Sandeep"
console.log(str1+str2)
let y;
console.log(y)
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