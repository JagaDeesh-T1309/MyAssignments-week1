// Initial Array
let fruits = ["Apple", "Banana", "Mango"];

console.log("Initial Array:", fruits);

// 1. push() - Add element at the end
fruits.push("Orange");
console.log("1. After push():", fruits);

// 2. pop() - Remove the last element
fruits.pop();
console.log("2. After pop():", fruits);

// 3. shift() - Remove the first element
fruits.shift();
console.log("3. After shift():", fruits);

// 4. unshift() - Add element at the beginning
fruits.unshift("Grapes");
console.log("4. After unshift():", fruits);

// 5. includes() - Check whether an element exists
let checkFruit = fruits.includes("Mango");
console.log("5. Includes Mango:", checkFruit);

// 6. indexOf() - Find the position of an element
let position = fruits.indexOf("Mango");
console.log("6. Index of Mango:", position);

// 7. join() - Convert array into a string
let result = fruits.join(", ");
console.log("7. After join():", result);

// 8. reverse() - Reverse the array
fruits.reverse();
console.log("8. After reverse():", fruits);

// 9. sort() - Sort the array alphabetically
fruits.sort();
console.log("9. After sort():", fruits);