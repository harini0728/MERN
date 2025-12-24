 // const express=require("express");
// const app=express();

// app.get("/",(req,res)=>{
//     res.send("Hello World");
// });

// app.get("/login",(req,res)=>{
//     res.send("Login Page");
// });

// //start the server
// app.listen(3000,()=>
// {
//     console.log("Server is running on http://localhost:3000");});


const express=require("express");//import express
const cors=require("cors");
const mongoose=require("mongoose");
const app=express();
app.use(cors());
app.use(express.json());//to convert into json format
// var users=[
//     {id:1,name:"Alex",email:"alex@text.com"},
//     {id: 2,name: "Jhon",email:"jhon@text.com"},
// ];// users is array here


mongoose
.connect("mongodb://localhost:27017/mern-kit")
.then(()=>{
    console.log("MongoDB connected");
})

.catch((err)=>
{
    console.error("Error connecting to MongoDB:");
});

const userSchema=new mongoose.Schema({
    name:{
        required:true,
        type:String,
    },
    email :{
        required:true,
        type:String,
    },
});
const UserModel=mongoose.model("User",userSchema);
app.get("/users",async(req,res)=>{
    try{
        const users=await UserModel.find({})
        res.json(users);
    }catch(error)
{
res.status(500).json({message:error.message});
}
})

app.post("/users",async(req,res)=>
{
    try{
        const newUser=new UserModel(req.body);
        await newUser.save();
        res.status(201).json(newUser);
    }
    catch(error)
    {
        res.status(500).json({message:error.message});//server error
    }
});
// app.get("/users",(req,res)=>{
//     res.json(users);
//  });

// app.post("/users",(req,res)=>{
//     const newUser = {...req.body};
//     users.push(newUser);//now 3 data
//     res.json(newUser);
//  });
 app.put("/users/:id",async(req,res)=>{
    try{
        const updateUser=await UserModel.findByIdAndUpdate(
            req.params.id,
            req.body);


        if(!updateUser)
        {
            return res.status(404).json({message:"User not found"})
        }

        res.json(updateUser);
    } catch(error)
    {
        res.status(500).json({message:error.message});
    }
});
//     const id = Number(req.params.id);
//     users=users.map((u)=>(u.id===id?{...u,...req.body}:u));
//     res.json({message:"updated"});
//  });
//  //localhost:5000/users/id
//  app.delete("/users/:id",(req,res)=>{
//     const id=Number(req.params.id);
//     users =users.filter((u)=>u.id!==id);
//     res.json({message:"Deleted"});
//  });
 app.listen(5000,()=>{
    console.log("Server running on port 5000");
 });