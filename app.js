require("dotenv").config();
const express = require("express");
const app = express();


const bcrypt =require("bcrypt");
const mongoose = require("mongoose");
app.use(express.json());

const port= process.env.PORT;
async function dbConnection (){
    try {
        await mongoose.connect(process.env.URL)
        console.log("connected");

    } catch (error) {
        console.log(error);
    }
}
dbConnection();

const User = require("./models/User");
app.post("/api/register", async (req,res)=>{
    try {
        const {userName,email, password, role} =req.body;
if (!userName || !email || !password) return res.json({ msg:"missing data"});

const  existUser = await User.findOne({email});
if (existUser)return res.status(400).json({msg:"account already exist "});

const hashpassword = await bcrypt.hash(password,10);

const user = await User.create({
    userName,
    email,
    password: hashpassword,
    role
});

res.status(201).json({
    msg:"done created user ",
    data: user,
})

    } catch (error) {
        console.log(error);
    }

});









app.post("/api/login", async(req,res)=>{
try {
    
    const {email,password} = req.body;
if (!email || !password) return res.json({ msg:"missing data"});


const  user = await User.findOne({email});
if (!user) 
    return res.status(400).json({msg:"account not found please create account "});

const matchPassword = await bcrypt.compare(password,user.password);
if (!matchPassword)
     return res.status(400).json({msg:"invalid password "});

// const authCode = Buffer.from(user._id.toString()).toString("base67");




res.status(200).json({
    msg:"success login",
    // data:authCode
});




} catch (error) {
    console.log(error)
}

});



app.listen(port, ()=>{
    console.log(`server is rinning at port ${port}`);
});