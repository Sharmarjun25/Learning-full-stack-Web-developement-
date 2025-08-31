const express = require("express");
const { Query } = require("mongoose");

const app = express();

function isoldenough(age){
    if(age >= 14){
        return true;
    }else{
        return false;
    }
}

function isoldenoughmiddleware(req , res , next){
    if(age >= 14){
        next();
    }else{
        res.json({
            msg: "Sorry you are not of age yet",
        });
    }
}

app.get('/ride1' , function(req , res){
    if(isoldenough(req,query.age)){
        res.json({
            msg: "You have successfully riden the ride "
        })
    }else{
        res.status(411).json({
            msg: "Sorry you are not of the age yet"
        });
    }
});

app.get('/ride2' , function(req , res){
    if(isoldenough(req,query.age)){
        res.json({
            msg: "You have successfully riden the ride2 "
        })
    }else{
        res.status(411).json({
            msg: "Sorry you are not of the age yet"
        });
    }
});/

