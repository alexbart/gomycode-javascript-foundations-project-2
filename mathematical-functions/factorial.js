function factorial(n) {

  let result = 1;

  for (let i = 1; i <= n; i++) {
    result *= i;
  }

  return result;
}

let num = Number(prompt("Enter a number:"));

alert("Factorial: " + factorial(num));