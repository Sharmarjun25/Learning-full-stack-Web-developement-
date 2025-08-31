let a = 2;
console.log(a);
// let and var can change the value of the variable

const b = 32;
//b = 42
console.log(b);

let name  = "Harkirat";
let age = 18;
let isMarried = false;

console.log("This persons name is  " +  name + "and their age is " + age);

if(isMarried){
    console.log(name + "is not married");
}else{
    console.log(name + "is married");
}


//Q1
let fisrtname = "Arjun";
let lastname  = "Sharma";
console.log("Hello " + fisrtname + lastname);

//Q2
let gender  =  "Male";
if(gender == "Male"){
    console.log("Hello sir!");
}else if(gender == "Female"){
    console.log("Hello mam!");
}

//Q3
let d = 0;
for(let i = 0;i <= 100 ; i++){
    d = d + i;
}
console.log(d);

// how to create an array in js

//const personArray = {"Harkirat" ; "Arjun" ; "Vansh"};

const ages = [21 , 22 , 23 , 24 , 25];

let max = ages[0];
for(let i = 0;i <= ages.length ; i++){
    if( ages[i] % 2 == 0){
        console.log(ages[i]);
    }
    if(ages[i] > max){
        max = ages[i];
    }
    console.log(max);
}
// how to declare objects in js 

const user1 = {
    firstname: "Harkirat",
    gender: "Male"
}

//this is array of objects 
/*const allusers = [{
    firstname: "Harkirat",
    gender: "Male"
} , {
    firstname: "Arjun",
    gender: "Male"
}, {
    firstname: "Tisha",
    gender: "female"
}
]
for(let i = 0 ; i <= allusers.length ; i++){
    if(allusers[i]["gender"] == "Male"){
        console.log(allusers[i]["firstname"]);
    }
}*/

// syntax of a function 

function sum( a , b){
    // do things with the input and return an output 

    return a + b;
    // we can also to this 
    const sumValue = a + b;
    return sumValue;
}
// calling a function

const value = sum(1,2);
console.log(value);


// functions can take other functions as input 
/*function sum(num1 , num2 , fntoCall){
    let result = num1 + num2 ;
     return fntoCall(result);
}
function displayResult(data){
    console.log("Result of the sum is :  " + data);
}
function displayPassiveResult(data){
    console.log("Sum's result is : " + data);
}

const ans = sum(1 , 2 , displayPassiveResult);
*/

function greet(){
    console.log("Hello world");
}

setTimeout(greet , 3*1000) // function after how many seconds the function will print
//setInterval(greet , 3*1000) // function after how many intervals it will print 

function calculateArithematic(a , b , arithematicFinalFunction){
    const ans = arithematicFinalFunction(a , b);
    return ans;
}
function sum( a , b){
    return a + b;
}
const value1 = calculateArithematic(1 , 2 , sum);
console.log(value1);


function sum(a , b){
    return a + b
}
function calculatesum(){
    return sum(10,20)
}
setTimeout(calculatesum , 2*1000);