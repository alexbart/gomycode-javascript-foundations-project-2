
function reverseString(str) {
    return str.split("").reverse().join("");
}

let input = prompt("Enter a string to reverse:")

alert("Reversed string: " + reverseString(input));