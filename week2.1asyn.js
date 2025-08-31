function square(n){
    return n * n ;

}

function cube(n){
    return n * n * n;
}

function sumofsquares(a,b){
    let square1 = square(a);
    let square2 = square(b);
    return square1 + square2;
}

function sumofcubes(a , b){
    let cube1 = cube(a);
    let cube2 = cube(b);
    return cube1 + cube2;
}

let ans = sumofsquares( 1 , 3);
console.log(ans);
let ans1 = sumofcubes(1 , 3);
console.log(ans1);

// settimeout and readfile are two asynchronus functions of js 
function onDone(){
    console.log("Hi there");
}
setTimeout(onDone , 3000);
console.log("After settimeout");
 

//fs library
const fs = require("fs");

fs.readFile("a.txt" , "utf-8", function(err,data){
    if(err){
        console.log(err);
    }else{
        console.log(data);
    }
    
    //if u want to write the data in a file or update the data
    data = data + "Arjun was here";
    fs.writeFile() 
});
console.log("done");

//how to write your own asyn function ?
// eg

/*function putcopyrighttofile(cb){
    fs.readFile("a.txt" , "utf-8",function(err,data){
        data = data + "copyright 2020 Arjun Sharma";
        fs.writeFile("a.txt",function(){
            cb();
        });
    });
}

putcopyrighttofile(function(){
    console.log("copyright has been put")
})*/

// callback inside callback inside callback

setTimeout(function(){
    console.log("hi there");

    setTimeout(function(){
        console.log("Inside the second one");

        setTimeout(function(){
            console.log("Inside the third one");
        },3000)
    },2000)
},1000)

//promise is just another class in javascript
function promisifiedMyownSettimeout(duration){
    const p = new Promise(function(resolve){
        setTimeout(function(){
            resolve();

        } ,duration);
    })
    return p;
}
const answer  = promisifiedMyownSettimeout(1000);
ans.then(function(){
    console.llog("timeout is done");
})
console.log
//function myownsettimeoutz(callback , duration){

// how to call 2 promisified functions 

function promisifiedTimeout(duration){
    const p = new Promise(function(resolve){
        setTimeout(resolve , duration);
    });
    return p;
}
//second asyn function will be inside 
promisifiedTimeout(1000).then(function(){
    console.log("first is done");
    promisifiedTimeout(2000).then(function(){
        console.log("second is done");
    })
})