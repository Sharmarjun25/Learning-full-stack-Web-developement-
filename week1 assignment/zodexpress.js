const express = require("express");

const app = express();

const zod = require("zod")
app.use(express.json())

const schema = zod.object({
    name: zod.string().min(1),
    email: zod.string().email("Please enter correct email ID"),
    password: zod.string().min(8),
    //if password want to be in integer format
    pass: zod.number().int().min(4 , "Please enter at least 4 digits ")
});

app.post("/register" , function(req , res){
    const response = schema.safeParse(req.body);

    if(!response){

        res.status(400).json({
            msg: "Invalid input error!",
            errors: result.error.format() 
        });
    }else{
        res.status(200).json({
            msg: "Successfully inputed!",
            data: response.data
        })
    }


})

app.listen(3000 , function(){
    console.log("Server currently running on http://localhost:3000\n");
})