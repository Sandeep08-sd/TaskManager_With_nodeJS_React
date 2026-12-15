// Learning about reduce() and sort

const arrays = [20,40,45,90,23,80]
console.log(`Before sorting ${arrays}`)
console.log(`Sorted arrays (smaller to bigger ) ${arrays.sort((a,b)=>(a-b))}`)
console.log(`Sorted arrays (bigger to smaller ) ${arrays.sort((a,b)=>(b-a))}`)
const arrays1=['Hello',"Sandeep","Arun","Kiran","Dilip","sandeep",'kiRan']
const arrays2=[140,'Sandeep',18,"sandeep","Kiran"]
console.log(`Sorted arrays (smaller to bigger ) ${arrays1.sort()}`)
console.log(`Sorted arrays (smaller to bigger ) ${arrays2.sort()}`)
console.log(`Sorted arrays (smaller to bigger ) ${arrays2.toString().split(',').sort()}`)
/*const total = arrays3.reduce((acc, num,i)=>{
    acc[i]=  (acc[i]/2!==0)
        return acc
},{})
console.log("Total = ",total)
const total1 = arrays3.reduce((acc, num)=>{
    acc[num]=  (acc[num]/2!==0)
        return acc
},{})
console.log(total1)*/
// studing reduce()
const arrays3=[80,67,5,34,87]
const total = arrays3.reduce((acc,num)=>
        (acc+num)/2,0)
console.log("Total : ",total)

// reduce() on objects
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});

console.log(count); // { apple: 3, banana: 2, orange: 1 }
