const numbers = [10, 20, 30, 40, 50];

console.log(numbers.splice(1, 2));
// 10 2 30 40 50 
console.log(numbers);
// 10, 20, 30, 40, 50
console.log(numbers.slice(1, 2));
// 20 | 2
console.log(numbers);
// [10, 20, 30, 40, 50]