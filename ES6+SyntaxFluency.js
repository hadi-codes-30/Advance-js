// Destructuring

const user = { name: 'Sara', age: 25, address: { city: 'Lahore' } };
const { name, age, address: { city } } = user;
console.log(name, age, city); 
const [first, second, ...rest] = [10, 20, 30, 40];
console.log(first, second, rest); 
function greet({ name, age = 18 }) {
  console.log(`${name} is ${age}`);
}
greet({ name: 'Ali' }); 


// Spread

const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; 
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 }; 
function sum(...nums) { 
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3)); 


// Optional chaining


const user2 = { profile: { email: 'x@test.com' } };

console.log(user2.profile?.email);        
console.log(user2.settings?.theme);      
console.log(user2.getStuff?.());          


// Nullish coalescing


const theme = user2.settings?.theme ?? 'default';
console.log(theme); 