function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

let sentence = prompt("Enter a sentence to capitalize:");

alert("Capitalized sentence: " + capitalizeWords(sentence));