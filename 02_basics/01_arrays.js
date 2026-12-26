// array

const myArr = [0, 1, 2, 3, 4, 5]
const myHeors = ["shaktiman", "naagraj"]

const myArr2 = new Array(1, 2, 3, 4)
console. log(myArr[1]);

// Array methods
myArr.push(6)
console.log(myArr); //[0,1,2,3,4,5,6]
myArr.unshift(0) 
console.log(myArr); //[0,0,1,2,3,4,5]
myArr.shift() // no parameter
console.log(myArr); //[0,1,2,3,4,5]

console.log(myArr.includes(9)); //false
console.log(myArr.indexOf(4)); //4

const newArr = myArr.join() // converts array to string

console. log(myArr) ;  // [0,1,2,3,4,5]
console.log(newArr) ; // 0,1,2,3,4,5
console.log(typeof newArr); // string 

// slice ,  splice

console.log("A  ",myArr); // A  [0,1,2,3,4,5]

const myn1 = myArr.slice(1, 3)

console.log(myn1) ; //[1,2]
console. log("B ", myArr) ; // B [0,1,2,3,4,5] 


const myn2 = myArr.splice(1, 3)
console.log("C ", myArr); // C [0,4,5,6]
console.log(myn2); //[1,2,3]