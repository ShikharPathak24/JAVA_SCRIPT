Primitive

// 7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId); //f

const bigNumber = 2342455678646790765433221n

// Reference (Non primitive)

 // Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];

let my0bj = {
    name: "hitesh",
    age: 22
};

const myFunction = function() {
    console.log("Hello world");
};
console.log(typeof bigNumber); //undefined


//******************************************* */


// Stack (Primitive), Heap (Non-Primitive)

let myYoutubename = "hiteshchoudharydotcom"

let anothername = myYoutubename
anothername = "chaiaurcode"

console.log(myYoutubename);//hiteshchoudharydotcom
console.log(anothername); //chaiaurcode

let userOne = {
    email: "user@google.com",
    upt: "user@ybl"
}

let userTwo = userOne

userTwo.email = "shikhar@google.com"
console.log(userOne.email); //"shikhar@google.com"
console.log(userTwo.email); //"shikhar@google.com"
    