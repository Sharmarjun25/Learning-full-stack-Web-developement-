// hospital real world example 
const express = require("express");
const app = express();
app.use(express.json()); // very important for post requests 

const users = [{
    name: "Arjun",
    kidneys:[{
        healthy: "false"
    },{
        healthy: "true"
    
    }]
}]

app.get("/" , function(req , res){
    const Arjunkidneys = users[0].kidneys;
    const noofkidneys = Arjunkidneys.length;
    let noofhealthykidneys = 0;
    for(let i = 0 ; i < noofkidneys ; i++){
        if(Arjunkidneys[i].healthy){
            noofhealthykidneys = noofhealthykidneys+1;

        }
    }
    const noofunhealthykidneys = Arjunkidneys - noofhealthykidneys;
    res.json({
        Arjunkidneys : noofkidneys,
        noofhealthykidneys : noofhealthykidneys,
        noofunhealthykidneys : noofunhealthykidneys
    }) ;
});

app.post("/" , function(req , res){
    const isHealthy = req.body.isHealthy;
    users[0].kidneys.push({
        healthy: isHealthy
    });
    res.json({
        msg: "Done!"
    });
})

app.put("/" , function(req , res){
    if(isthereatleastoneunhealthykidney()){
        for(let i = 0 ; i<users[0].kidneys.length;i++){
            users[0].kidneys[i].healthy = true;
        }
        res.json({
            msg: "All kidneys made healthy!"
        });
    }else{
        res.json({
            msg: "All kidneys are already healthy!"
        });
    }
})

app.delete("/" , function(req , res){
    if(isthereatleastoneunhealthykidney()){
        const newkidneys = [];
        const kidneys = users[0].kidneys;
        for(let i = 0 ; i < kidneys.length ; i++){
            if(kidneys[i].healthy){
                newkidneys.push({
                    healthy: true
                })
            }
        }
        users[0].kidneys = newkidneys;
        res.json({
            msg: "Unhealthy kidneys removed!"
        });
    }else{
        res.status(411).json({
            msg: "You have no bad kidneys"
        });
    }
})

function isthereatleastoneunhealthykidney(){
    for(let i = 0 ; i < users[0].kidneys.length;i++){
        if(!users[0].kidneys[i].healthy){
            return true ;
        }
    }
    return false;
}
app.listen(3000 , function(){
    console.log("Server running on http://localhost:3000");
});