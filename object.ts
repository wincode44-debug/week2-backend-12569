const user: {name: string; age: number} = {
    name: "Alice",
    age: 30
};

console.log(user.name); // Output: Alice
console.log(user.age); // Output: 30
console.log(user); // Output: { name: 'Alice', age: 30 }
console.log(typeof user); // Output: object
console.log(`user.name is ${user.name} and age is ${user.age}`); // Output: user.name is Alice and age is 30