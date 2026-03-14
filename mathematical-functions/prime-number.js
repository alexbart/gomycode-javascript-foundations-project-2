function isPrime(num) {

  if (num <= 1) return false;

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

let number = Number(prompt("Enter a number:"));

if (isPrime(number)) {
  alert(number + " is a Prime number");
} else {
  alert(number + " is NOT a Prime number");
}