
// a website which has 2 endpoints 
//POST/signin
/* body-{
username: string
pssword : string
returns a json web token with username encrypted

GET/users
Headers- authorization header
returns an array of all users is user is signed in (tokens is correct
Returns 403 status code if not )
*/

const express = require("express");
const jwt = require("jsonwebtoken");//an implementation of json web token
const { use } = require("react");

const jwtPassword = "123456"
const app = express();
app.use(express.json());

// this is in memmory database 

const ALL_USERS=[{
    username: "harkirat@gmail.com",
    password: "123",
    name: "harkirat singh"
},
{
    username: "raman@gmail.com",
    password: "123321",
    name: "Raman singh"
},
{
    username: "priya@gmail.com",
    password: "123321",
    name: "Priya Kumari"
},
];

function userExists(username , password){
    // write logic to return true or false if the user exists
    // in ALL_USERS array
    const userExists = false;
    for(let i = 0 ; i <ALL_USERS.length;i++){
        if(ALL_USERS[i].username == username && ALL_USERS[i].password == password){
            userExists = true;
        }
    }
    return userExists;
}

app.post("/signin" , function(req , res){
    const username = req.body.username;
    const password  = req.body.password;

    if(!userExists(username , password)){
        return res.status(403).json({
            msg : "user doesn't exists in our memory db" });
    }
    var token = jwt.sign({username: username},jwtPassword);
    return res.json({
        token,
    });
});

app.get("/signin" , function(req , res){
    const token = req.headers.authorization;
    /*try{
        const decoded = jwt.verify(token , jwtPassword);
        const username = decoded.username;
    }catch(err){
        return res.status(403).json({
            msg: "Invalid token",
        });
    }*/
   //return a list of users other than this username
   const decoded = jwt.verify(token , jwtPassword);
   const username = decoded.username;
   res.json({
    users: ALL_USERS.filter(function(value){
        if(value.username == username){
            return false
        }else{
            return true;
        }
    })
   })
})

app.listen(3000)