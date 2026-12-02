let score = "33abc"
let score1 = "null"
let score2 = "undefined"
let score3 = "false"
let score4 = "shikhar"

console.log(typeof score)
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