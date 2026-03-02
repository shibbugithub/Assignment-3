// Q1) Create an array of states in india.
// Remove all the names starting with vowels from the list. Use array.filter.
console.log("------------ Assignment 3 Q1 -------------")
let statesInIndia = ["Andhra Pradesh", "Aruranchal Pradesh", "Assam", "Bihar", "Chattisgarh"]
let statesWithoutVowels = statesInIndia.filter(statesInIndia => !/^[AEIOUaeiou]/.test(statesInIndia))
console.log(statesWithoutVowels)

console.log("------------ Assignment 3 Q2 -------------")
// Q2) let str = 'I love my India'
// output expected = 'India my love I'
// Write code for this.
let str = "I love my India"
let words = str.split(" ")
let reversedWords = words.reverse()
let reversedstr = reversedWords.join(" ")
console.log(reversedstr)

console.log("------------ Assignment 3 Q3 -------------")

// Q3) let string = 'INDIA'
// output = 'INDONESIA'
// Use array.splice
let string = "INDIA"
let stringArray = string.split("")
stringArray.splice(3, 0, "O", "N", "E", "S")
let newString = stringArray.join("")
console.log(newString)

console.log("------------ Assignment 3 Q4 -------------")

// Q4) Take any string with minimum 20 characters. Count number of consonant and vowel in the string.
let string1 = "This is a sample string for counting vowels"
let vowels = "aeiouAEIOU"
let vowelCount = 0
let consonantCount = 0

for (let char of string1){
    if (vowels.includes(char)){
        vowelCount++
    }
    else if(char.match(/[a-zA-Z]/)){
        consonantCount++
    }
}
console.log(`Numbers of vowels: ${vowelCount}`)
console.log(`Numbers of consonants: ${consonantCount}`)

console.log("------------ Assignment 3 Q5 -------------")

// Q5) Write a function to replace wrong word with correct word in any sentance.
// Like this - correctfn(string, wrong, correct)
// Use string.replace in function.

function correctfn(string, wrong, correct){
    return string.replace(new RegExp(wrong, "g"), correct)
}
let sentence = "I have a cat"
let correctedSentence = correctfn( sentence, "cat", "dog")
console.log(correctedSentence)

console.log("------------ Assignment 3 Q6 -------------")

// Q6) inputArr = [1,2,3,9,10,7,5,4,3]
// answer = [9, 10, 7]
// User array.filter and return numbers greater than 5.
let inputArr = [1,2,3,9,10,7,5,4,3]
let filteredArr = inputArr.filter(num => num > 5)
console.log(filteredArr)

console.log("------------ Assignment 3 Q7 -------------")

// Q7)
// const students = [
// { name: "Ram", scores: [80, 70, 60] },
// { name: "Mohan", scores: [80, 70, 90] },
// { name: "Sai", scores: [60, 70, 80] },
// { name: "Hemang", scores: [90, 90, 80, 80] },
// ];
// Output = [
// { name: "Ram", average: 70 },
// { name: "Mohan", average: 80 },
// { name: "Sai", average: 70 },
// { name: "Hemang", average: 85 },
// ];
// Use array.map and array.reduce.

const students = [
    { name: "Ram", scores: [80, 70, 60] },
{ name: "Mohan", scores: [80, 70, 90] },
{ name: "Sai", scores: [60, 70, 80] },
{ name: "Hemang", scores: [90, 90, 80, 80] }
];
let studentsWithAverage = students.map(student => {
    let totalScore = student.scores.reduce((acc, score) => acc + score, 0)
    let average = totalScore / student.scores.length
    return { name: student.name, average: average }
})
console.log(studentsWithAverage
)

console.log("------------ Assignment 3 Q8 -------------")

// Q8) Write a function to find repeated sum of digits until there is only a single digit in the number.
// Example - 456 - 4+5+6 = 15 - 1+5 = 6.
function repeatedSumOfDigits(num) {
    while (num >= 10) {
        let sum = 0;
        while (num > 0) {
            sum += num % 10;
            num = Math.floor(num / 10);
        }
        num = sum;
    }
    return num;
}
console.log(repeatedSumOfDigits(456));

console.log("------------ Assignment 3 Q9 -------------")


// Q9) Write a function to count the number of words in a paragraph.
function countWords(paragraph) {
    let words = paragraph.trim().split(/\s+/);
    return words.length;
}
let paragraph = "lorem ipsum dolar sit amet consectetur adipiscing elit"
console.log(countWords(paragraph))

console.log("------------ Assignment 3 Q10 -------------")

// Q10) Write a function to reverse a string.
// Input - Hello
// Outpur - olleH

function reverseString(str){
    return str.split("").reverse().join("")
}
console.log(reverseString("Hello"))


console.log("------------ Assignment 3 Q11 -------------")

// Q11)
// Input

// [
//     student1: {
//         subject1: 44,
//         subject2: 56,
//         subject3: 87,
//         subject4: 97,
//         subject5: 37
//     },
//     student2: {
//         subject1: 44,
//         subject2: 56,
//         subject3: 87,
//         subject4: 97,
//         subject5: 37
//     },
//     student3: {
//         subject1: 44,
//         subject2: 56,
//         subject3: 87,
//         subject4: 97,
//         subject5: 37
//     }
// ]
    
// Output: -
// [
//     student1: {
//         average: 44
//     },
//     student2: {
//         average: 44
//     },
//     student3: {
//         average: 44
//     }
// ]
// Write code to find average as mentioned above. Use array and object methods.

let studentsScores = {
    student1: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },
    student2: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },
    student3: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    }

}
let studentsAverage = () => {
    let result = {}
    for (let student in studentsScores) {
        let total = 0;
        for (let subject in studentsScores[student]) {
            total += studentsScores[student][subject];
        }
        result[student] = { average: total / 5 };
    }
    return result;
}
console.log(studentsAverage())