function sumArray(arr) {
  let sum = 0;

  for (let num of arr) {
    sum += num;
  }

  return sum;
}

let input = prompt("Enter numbers separated by commas:");

let numbers = input.split(",").map(Number);

alert("Sum: " + sumArray(numbers));