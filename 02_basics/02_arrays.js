const marvel_heros = ["thor","iroman","spiderman"]
const dc_heros = ["batman","superman","flash"]

marvel_heros.push(dc_heros)
console.log(marvel_heros); 
//[ 'thor', 'iroman', 'spiderman', [ 'batman', 'superman', 'flash' ] ]
//push element in the existing array

const allHeros = marvel_heros.concat(dc_heros)
console.log(allHeros);
//[ 'thor', 'iroman', 'spiderman', [ 'batman', 'superman', 'flash' ] ]
//concat gives a new array

//spread operator

const all_new_heros = [ ... marvel_heros, ... dc_heros]

console. log(all_new_heros) ;

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_array = another_array. flat(Infinity)
console. log(real_another_array) ;

console. log (Array. isArray ("Hitesh") )
console. log (Array. from("Hitesh") )

console . log (Array . from ( {name: "hitesh"}) ) // interesting

let s1 = 100
let s2 = 200
let s3 = 300

console. log(Array.of (score1, score2, score3));