// if this is an array of number with atleast 1 input , return true else return false
 // how to do it with zod 


 const zod = require("zod");


function validateInpute(arr){
    /*const schema = zod.array(zod.number());
    const response = schema.safeParse(arr);
    console.log(response);*/

    const schema = zod.object({
        email: zod.string().email(),
        password: zod.string().min(8)
    })

    const response = schema.safeParse(zod.object);
    console.log(response);

}
/*validateInpute({
    email: "arjun2508sharma@gmail.com",
    password: "arjunsharma"
})*/

app.post("/login" , function(req , res){
    const response = validateInpute(req.body)
    if(!response.success){
        res.json({
            msg: "You have given wrong inputs"
        })
        return;
    }else{
        res.json({
            msg: "You have given right inputs"
        })
    }
})

