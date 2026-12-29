let str1 = "madam";
let str2 = "hello";
let str3 = "level";

// Function to reverse a string
function reverseString(str) {

    // Convert string into characters
    let characters = str.split("");

    // Declare empty string
    let reversed = "";

    // Loop through characters in reverse direction
    for (let i = characters.length - 1; i >= 0; i--) {

        reversed = reversed + characters[i];

    }
    // Return reversed string
    return reversed;
}


// Function to check palindrome
function isPalindrome(str) {

    let reversed = reverseString(str);

    if (str === reversed) {
        return true;
    } else {
        return false;
    }
}


console.log("--------------------");

console.log("Original String: " + str1);
console.log("Reversed String: " + reverseString(str1));
console.log("Is Palindrome: " + isPalindrome(str1));

console.log("--------------------");

console.log("Original String: " + str2);
console.log("Reversed String: " + reverseString(str2));
console.log("Is Palindrome: " + isPalindrome(str2));

console.log("--------------------");

console.log("Original String: " + str3);
console.log("Reversed String: " + reverseString(str3));
console.log("Is Palindrome: " + isPalindrome(str3));

console.log("--------------------");
