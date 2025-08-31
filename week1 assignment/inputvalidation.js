const express = require("express")
const app = express();

app.use(express.json());

app.post("/health-checkup" , function(req , res){
    const kidneys = req.body.kidneys;

    if(!kidneys){
        res.json({
            msg: "Wrong inputs"
        })
    }else{
        const kidneylength = kidneys.length;

    res.send("You have " + kidneylength + "kidneys");
    }
    
});


//global catches is another middleware 

app.use(function(err , req , res , next){
    msg: "Sorry something is up with our server"
})

app.listen(3000);