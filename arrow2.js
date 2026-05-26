"use strict";
// (Traditional function vs Arrow function)
// function add(a:number, b: number): number {
//     return a + b;
// }
//แบบปกติ Arrow function (Block body)
// const add = (a:number, b: number) => {
//     return a + b;
// };
//แบบย่อ Implicit return
const add = (a, b) => a + b;
const sum = add(5, 10);
console.log(`The sum of 5 and 10 is: ${sum}`);
