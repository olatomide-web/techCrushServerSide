const express = require("express");
const app = express();
const port = 5000;

app.get("/", function(request, response){
    response.send("server is running")
});


const users = [
    {id : 1, name : "alice", age : "24", email: "alice@gmail.com"},
    {id : 2, name : "bob", age : "19", email: "bob@gmail.com"},
]

//GET ALL USERS
app.get('/users', (req, res) => {
    res.status(200).json(users);
})

//GET A SINGLE USER BY ID
app.get('/users/:id', (req,res) =>{
    const id = parseInt(req.params.id);
    const user = users.find(el => el.id === id);

    if(!user){
        return res.status(404).json({error: 'user not found'});
    }
    res.status(200).json(user);
});

app.listen(port, function(){
    console.log(`server is listening on port: ${port}`)
})

