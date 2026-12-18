let score = "33abc"
let score1 = "null"
let score2 = "undefined"
let score3 = "false"
let score4 = "shikhar"

console.log(typeof score)
// 2nd way to get the data type as a method
console.log(typeof (score))

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber);

//"33" => 33
//"33abc" => NaN
// true => 1; false => 0

let isLoggedIn = "shikhar"

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn);

// 1 => true ;
// 0 => false;
// "" => false;
// "shikhar" => true;

let someNumber = 33

let stringNumber = String(someNumber)
console.log(stringNumber); // 33
console.log(typeof stringNumber); //string

// *************operations***********
let value = 3
let negValue = -value
console.log(negValue); //-3
console.log(2+2); //4
console.log(2-2); //0
console.log(2*2); //4
console.log(2**2); //4
console.log(2/3); //0.6666666666
console.log(2%2); //0

let str1 = "Hello"
let str2 = " Shikhar"
let str3 = str1 + str2
console.log(str3); //Hello Shikhar

console.log("1" + 2); //12
console.log("1" + "2"); //12
console.log(1 + "2"); //12
console.log("1" + 2 + 3); //123
console.log(1 + 2 + "2"); //32
console.log(true); //true
console.log(+true); //1
// console.log(true+); //error
console.log(+""); //0

let num1, num2, num3
num1 = num2 = num3 = 2 + 2

let gameCounter = 100
gameCounter++;
console.log(gameCounter); //101

let x = 3;
const y = x++;

console.log(`x:${x}, y:${y}`);
// Expected output: "x:4, y:3"

let a = 3;
const b = ++a;

console.log(`a:${a}, b:${b}`);
// Expected output: "a:4, b:4"