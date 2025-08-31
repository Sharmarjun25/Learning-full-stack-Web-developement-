/*const express = require("express");
const app = express();
const port = process.ENV.PORT || 3000
// this is known as environment variaable 

app.get('/', function(req,res){
    //we can also write this as app.get('/',(req,res)=>{
        //})
         setTimeout(() => {
            res.statues(401).send("Hello World!")
        },3000);
    
})

//app.post('/backend-api/co')

app.listen(port , function(){
    console.log(`Example app listening on port ${port}`)
})
//req =  request , res = response
app.post('/conversations',function(req , res){
    console.log(req.headers["authorization"])
    res.send({
        msg: "2+2 = 4"
    })
})

app.get("/route-handler",function(req,res){
    res.json({
        name: "Arjun",
        age: 21
    })
})*/