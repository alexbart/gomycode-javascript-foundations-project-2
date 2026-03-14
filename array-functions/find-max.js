function findMax(arr) {
  return Math.max(...arr);
}

let input = prompt("Enter a list of numbers separated by commas:");
let numbers = input.split(",").map(Number);

alert("The maximum number in the array is: " + findMax(numbers));