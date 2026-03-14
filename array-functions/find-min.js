function findMin(arr) {
  return Math.max(...arr);
}

let input = prompt("Enter a list of numbers separated by commas:");
let numbers = input.split(",").map(Number);

alert("The minimun number in the array: " + findMin(numbers));