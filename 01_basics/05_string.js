const name = "shikhar pathak"
const repoCount = 50

console.log(name + repoCount + "value");
 //shikhar pathak50value

 console. log( `Hello my name is ${name} and my repo count is $
{repoCount}`); // modern way of the syntax
//string intopolation

const gameName = new String("hie-fie") 
// another way to create a string.

console.log(gameName[0]); //h
console.log(gameName.__proto__); //{}

console.log(gameName.length); //6
console.log(gameName.toUpperCase()); //HIEFIE
console.log(gameName.charAt(3)); //f
console.log(gameName.indexOf('f')); //3

const newString = gameName.substring(0, 4)
console. log(newString);

const anotherString = gameName.slice(-8, 4)
console. log(anotherString);

const newStringOne ="  shikhar   "
console. log(newStringOne); //  shikhar  
console. log(newStringOne.trim()); //shikhar

const url = "https://hitesh.com/hitesh%20choudhary"

console. log(url. replace('%20', '-'))


console. log (url. includes ('hitesh' ))

console. log (gameName. split('-'));