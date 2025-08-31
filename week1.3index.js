//strings functions
// to calculate length of string
function getlength(str){
    console.log("Original String",str);
    console.log("String length" , str.length);
}
getlength("Hello World")

// to get index

function findindexof(str , target){
    console.log("Original String:" , str);
    console.log("Index:" , str.indexOf(target));
    //If a word is repeated many times than to get the index of the last wordthen
    console.log("Last Index:" ,  str.lastIndexOf(target));
}
findindexof("Hello World World","World");

//to get slicing 

function getSlice(str , start , end){
    console.log("Original String:" , str);
    console.log("After slice:" , str.substring(start , end));

}
getSlice("Arjun Sharma" , 0  , 5);

//to replace
str = "Hello World";
a = str.replace("World" , "Javascript");
console.log(a)

// to split the string
const value = "Hi my name is Arjun";
a = value.split(" ");
b = value.split(" , ");
console.log(a);
console.log(b);
// to upper and to lower

function toUpper(str){
    console.log("Original String:" , str);
    console.log("After toUppercase:" , str.toUpperCase());

}
toUpper("Hello World");


function toLower(str){
    console.log("Original String:" , str);
    console.log("After lowercase: " , str.toLowerCase());

}
toLower("Hello World");

// different methods in numbers 
//parsing a number to integer

console.log(parseInt("42"));
console.log(parseInt("42px"));
console.log(parseInt("42.34"));

//parsing float to int
console.log(parseFloat(3.14));

// Arrays
//to push at the end a number
const iniatialArray = [ 1 , 2 ,3 ];
iniatialArray.push(2);
console.log(iniatialArray);
// to pop a number in the array
iniatialArray.pop();
console.log(iniatialArray);
// to push a number in the front
iniatialArray.unshift(0);
console.log(iniatialArray);
// to pop a number from the front of the array
iniatialArray.shift();
console.log(iniatialArray);

// to concatinate 2 arrays
let arr1 = [ 1 , 2 , 3 , 40];
let arr2 = [3 , 56 , 65 , 70];
 const finalArray = arr1.concat(arr2);
console.log(finalArray);

//callbacks