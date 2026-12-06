function greet(name) {
  return `Hello, ${name}`;
}

function add(a, b) {
  return a + b;
}

function fact(n) {
  if (n === 0 || n === 1) return 1;
  let fact = 1;
  for (let i = 2; i <= n; i++) {
    fact *= i;
  }
  return fact;
}

console.log(greet("Uday"));
console.log(add(2, 4));
console.log(fact(5));
