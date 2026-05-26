"use strict";
const ages = [18, 22, 15, 30, 25];
const adults = ages.filter((age) => {
    return age >= 18;
});
console.log(adults); // Output: [18, 22, 30, 25]
