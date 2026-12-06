const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

console.log(fruits.splice(2, 1));
// "Apple", "Mango", "Orange", "Grapes"
console.log(fruits);
// Banana
console.log(fruits.splice(1, 0, "Kiwi"));

console.log(fruits);