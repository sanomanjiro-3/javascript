// Змінні різних типів
let username: string = "Alice";
let age: number = 21;
let isStudent: boolean = true;
let anything: any = { note: "може бути будь-що" };

// Масиви з конкретними типами
const fruits: string[] = ["apple", "banana", "cherry"];
const points: number[] | string[] = [10, 20, 30, 40];

// Вивід у консоль
console.log("username:", username);
console.log("age:", age);
console.log("isStudent:", isStudent);
console.log("anything:", anything);
console.log("fruits:", fruits.join(", "));
console.log("points sum:", points.reduce((a, b) => a + b, 0));
