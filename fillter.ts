const ages: number[] = [18, 22, 15, 30, 25];

const adults: number[] = ages.filter((age: number) => {
    return age >= 18;
});

console.log(adults); // Output: [18, 22, 30, 25]
