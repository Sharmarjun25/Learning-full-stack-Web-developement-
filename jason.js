const users = '{"name": "harkirat" , "age": 24, "gender": "male"}'
//JSON.parse
// converts string to integer
//JSON.stringify
//converts obects to strings
const user = JSON.parse(users)
console.log(user["gender"]);

const users2 = {
    name: "Arjun",
    gender: "male"
}
const finals = JSON.stringify(users2)
console.log(finals);
