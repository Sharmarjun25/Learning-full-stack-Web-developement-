const express = require("express")
const mongoose = require("mongoose");
const app = express();
mongoose.connect("mongodb+srv://Sharmarjun25:sharmarjun25@cluster0.qwm4ugs.mongodb.net/");

app.use(express.json());

const User = mongoose.model('Users', { name: String , email: String , password: String});

app.post("/signup", async function(req , res){
    const username = req.body.username;
    const password = req.body.password;
    const name = req.body.name;


    const existinguser = await User.findOne({email: username});
    if(existinguser){
        return res.status(400).send("Username already exists");
    }
    const user = new User({ name: 'Harkirat Singh' ,
     email: 'arizn@example.com' , 
     password: '123456' 
    });
    user.save();
    res.json({
        "msg":"User created successfully"
    })
});



// kitty.save().then(() => console.log('meow'));