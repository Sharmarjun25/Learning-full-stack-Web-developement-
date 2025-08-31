const dog = {
    name: "doggie",
    legcount : 2,
    speaks: "Bhow bhow"
}

const cat = {
    name: "billi",
    legcount: 2,
    speaks: "meow meow"
}
console.log("animal " + dog["name"] + " " + dog["speaks"])
console.log("animal " + cat["name"] + " " + cat["speaks"] )
 // we can do this other way also 

 function printstr(animal){
    console.log("animal" + animal["name"] + " " + animal["speaks"]);
 }

 printstr(dog);
 printstr(cat);

 // how to create it the right way
 class Animal {
    constructor(name , legcount , speaks){
        this.name = name;
        this.legcount = legcount;
        this.speaks  = speaks;
    }
 }
 let doggie = new Animal("dog" , 4 , "bhow bhow"); // creating objects
 let cattie = new Animal("cat" , 2 , "meow");
 