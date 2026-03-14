function fibonacci(n) {

  let sequence = [0,1];

  for (let i = 2; i < n; i++) {
    sequence[i] = sequence[i-1] + sequence[i-2];
  }

  return sequence;
}

let terms = Number(prompt("How many Fibonacci terms?"));

alert("Fibonacci sequence:\n" + fibonacci(terms));