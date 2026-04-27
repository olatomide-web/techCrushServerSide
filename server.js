//step 1: import the express module
const express = require('express');

//step 2: create an express application instance
const app = express();

const studentInfo = [
    {name : "alice", age : "24", grade: "A"},
    {name : "bob", age : "19", grade: "B"},
    {name : "aishat", age : "29", grade: "C"},

];

//step 3: define a route handler for GET requests to /
app.get('/', function(req, res){ //request and response
    res.send('Hello, world! welcome to express.js!');
});

app.get("/about",function(request, response){
    response.send("About Page")
});

app.get("/contact",(request, response) => {
    response.send("contact Page")
});
app.get("/all-data",(req, res) => {
    res.json(studentInfo[0])
})

//step 4: start listening on port 3000
app.listen(3000, function(){
    console.log('server is up and running')
});