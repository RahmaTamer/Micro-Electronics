require("dotenv").config();
const express = require("express");
const app = express();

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







app.listen(port, ()=>{
    console.log(`server is rinning at port ${port}`);
});