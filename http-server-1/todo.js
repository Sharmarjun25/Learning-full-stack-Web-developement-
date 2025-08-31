const express = require("express");
const app = express();
const port = 3000;
app.use(express.json());

let todo = [];
let idcounter = 1;

app.get("/todo" , function(req , res){
    res.json(todo);
});

app.post("/todo",function(req , res){
    const {title} = req.body;
    if(!title){
        return res.status(400).json({
            msg:"Title is required"
        });
    }
    const newTodo = {
        id: idCounter++,
        title,
        completed: false
    };

    todo.push(newTodo);
    res.status(201).json(newTodo);
});

app.put("/todo")