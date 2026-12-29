// Example 1: Find last word length

let s1 = "Hello World";

let words1 = s1.split(" ");

let lastWord1 = words1[words1.length - 1];

console.log("Example 1 Output:", lastWord1.length);


// Example 2: Find last word length after trimming

let s2 = " fly me to the moon ";

let words2 = s2.trim().split(" ");

let lastWord2 = words2[words2.length - 1];

console.log("Example 2 Output:", lastWord2.length);


// Example 3: Check Anagram

function isAnagram(str1, str2) {

    let word1 = str1.toLowerCase().trim()
    let word2 = str2.toLowerCase().trim()

    let sorted1 = word1.split("").sort().join("");
    let sorted2 = word2.split("").sort().join("");

    return sorted1 === sorted2;
}

console.log("Example 3 Output 1:", isAnagram(" listen ", "silent"));

console.log("Example 3 Output 2:", isAnagram("hello", "world"));