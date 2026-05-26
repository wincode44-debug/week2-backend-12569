"use strict";
const employees = [
    { id: 1, name: "Alice", role: "Developer" },
    { id: 2, name: "Bob", role: "Designer" },
    { id: 3, name: "Charlie", role: "Manager" },
];
const employeeIntroductions = employees.map((employee) => {
    return `Hello, I'm ${employee.name}, a ${employee.role}.`;
});
console.log(employeeIntroductions); // Output: ["Hello, I'm Alice, a Developer.", "Hello, I'm Bob, a Designer.", "Hello, I'm Charlie, a Manager."]
