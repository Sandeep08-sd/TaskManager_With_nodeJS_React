// Spread
const arr =[10,20,30,40,50]
console.log(arr)
const arr1 =[...arr,60,70,80,90,100]
console.log(arr1)
//rest
function sums(...nums){
    let sum =0
    for(let i of nums){
        sum+=i;
    }
    return sum;
}
console.log(sums(100,200,300,400,500))