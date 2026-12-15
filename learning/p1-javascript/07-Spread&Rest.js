/*// Spread
const arr =[10,20,30,40,50]
console.log(arr)
const arr1 =[...arr,60,70,80,90,100]
console.log(arr1)
const admin2={
    id:1919,
    role:"Admins",
    name:"Sandeep L",
    DOJ:"12/23/2024"
}
const employee=[
    ...admin2,
    {id:19201,role:"Tech-Lead",name:"Guru",DOJ:"11/23/2023"},

]
console.log(employee,"_________")
//rest
function sums(...nums){
    let sum =0
    for(let i of nums){
        sum+=i;
    }
    return sum;
}
console.log(sums(100,200,300,400,500))*/
// New Example or works on spread and rest.
const admin1 = {
  id: 1,
  name: "Maya",
  role: "Admin",
  tags: ["ops", "billing"],
};

// 1. Fix line 13: put admin1 inside an array as one item (no '...')
const admins = [admin1];
console.log(admins); // [{ id: 1, name: "Maya", role: "Admin", tags: [...] }]

// 2. Object spread: copy and override one field
const promotedAdmin = { ...admin1, role: "Lead" };
console.log(promotedAdmin.role); // "Lead"
console.log(admin1.role); // "Admin"

// 3. Merge two objects: later keys win on collisions
const defaults = { theme: "light", retries: 2 };
const overrides = { retries: 5, compact: true };
const config = { ...defaults, ...overrides };
console.log(config); // { theme: "light", retries: 5, compact: true }

// 4. Shallow copy proof: mutating nested 'tags' affects admin1.tags
const shallowCopy = { ...admin1 };
shallowCopy.tags.push("security");
console.log(admin1.tags); // ["ops", "billing", "security"] — mutated!

// 5. Rest in destructuring
const { id, ...others } = admin1;
console.log({ id, others }); // id: 1, others: { name: "Maya", role: "Admin", tags: [...] }

// 6. Rest parameters in a function (already good)
function totals(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}
console.log(totals(10, 20, 30)); // 60