/* Assignment: Write a program to perform the following tasks:
1. Count the total number of words in the sentence.
2. Print the sentence words in reverse order.
3. Convert the first character of each word to uppercase and print original sentence
 */

const sentence: string = "Java programming is fun and challenging";

const words: string[] = sentence.split(" ");
console.log("Sentence is:" + sentence);
console.log(words);
// console.log("Array of words is: " + words);

// Count the words
console.log("Total words in the sentence are " + words.length);

// Print sentence in reverse order of words
let reverseSentence: string = "";
for (let i: number = words.length - 1; i >= 0; i--) {
    reverseSentence = reverseSentence + words[i] + " ";
}
console.log("Reverse Sentence is : " + reverseSentence.trim());

//Print all the characters in reverse order.
let reverse : string = " ";
for(let j : number =sentence.length - 1; j >= 0; j--) {
    reverse = reverse + sentence.charAt(j);

}
console.log("Sentence in reverse characters is: " + reverse);

// Print each word of sentence with first letter in upper case
// let uppercaseSentence: string = "";
// for (const word of words) {
//     uppercaseSentence = uppercaseSentence + word.substring(0, 1).toUpperCase() + word.substring(1) + " ";
// }
// console.log("Uppercase Sentence is : " + uppercaseSentence.trim());

// export {};

let uppercaseSentence : string = "";
for (const word of words) {
    uppercaseSentence = uppercaseSentence + word.substring(0, 1).toUpperCase() + word.substring(1) + " ";

}
console.log("Uppercase Sentence is : " + uppercaseSentence.trim());
