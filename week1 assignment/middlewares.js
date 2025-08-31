const express = require("express");

const app = express();

app.use(express.json());

app.get("/healthy-checkup" , function(req , res){
    const usernasme = req.headers.username;
    const password = req.headers.password;
    const kidneyId = req.query.kidneyId;

    if(!(username === "harkirat" && password === "pass")){
        res.status(400).json({
            msg : "Somethings up with your input "
        })
        return;
    }

    if(kidneyId != 1 && kidneyId != 2){
        res.status(400).json({
            msg : " Somethings up with your input "
        })
        return;
    }

    res.json({
        msg : "Your kidney is fine!"
    })
});

app.listen(3000);

// how to use middlewares in js 

function usermiddleware(req , res , next){
    if(username != "heakirat" && password != "pass"){
        res.status(403).json({
            msg: "Incorrect inputs" ,
        });
    }else{
        next();
    }
};


function kidneymiddleware(req , res , next){
    if(kidneyId != 1 && kidneyId != 2){
        res.status(403).json({
            msg: "Incorrect inputs",
        });
    }else{
        next();
    }
};

app.get("/health-checkup" , usermiddleware , kidneymiddleware , function(req , res){
    res.send("Your heart is healthy");
});

app.get("/kidney-checkup" , usermiddleware , kidneymiddleware , function(req , res){
    res.send("Your kidney is fine ");
});


app.get("/heart-checkup" , usermiddleware , function(req , res){
    res.send("Your heart is fine");
})
app.listen(3000);