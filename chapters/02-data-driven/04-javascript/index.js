/*
Challenge 1:
Given an array of numbers, return an array of each number, squared
*/
const nums = [1, 2, 3, 4, 5]
// -->       [1, 4, 9, 16, 25]
// Your code here
const squared = nums.map(entry => entry * entry)
console.log("squared:", squared)




/*
Challenge 2:
Given an array of strings, return an array where 
the first letter of each string is capitalized
*/

const names = ["alice", "bob", "charlie", "danielle"]
// -->        ["Alice", "Bob", "Charlie", "Danielle"]
// Your code here
const upperNames = names.map(entry => entry.charAt(0).toUpperCase() + entry.slice(1))

console.log(`Upper 1: ${upperNames}`)

console.log("Upper 2:", upperNames)

/*
Challenge 3:
Given an array of strings, return an array of strings that wraps each
of the original strings in an HTML-like <p></p> tag.

E.g. given: ["Bulbasaur", "Charmander", "Squirtle"]
return: ["<p>Bulbasaur</p>", "<p>Charmander</p>", "<p>Squirtle</p>"]
*/

const pokemon = ["Bulbasaur", "Charmander", "Squirtle"]
// -->          ["<p>Bulbasaur</p>", "<p>Charmander</p>", "<p>Squirtle</p>"]
// Your code here
const wrappedString = pokemon.map(entry => "<p>"+entry+"</p>")
console.log("wrapped string ",wrappedString)

const wrappedString2 = pokemon.map(entry => `<p>${entry}</p>`)
console.log(wrappedString2)