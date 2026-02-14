const mongoose =require ("mongoose");

const userSchema = new mongoose.Schema({
    userName:{
    type:String,
    required:true,
    trim:true

    },

    email:{
        type:String,
        required:true,
        trim:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minLength:6
    },
    role:{
        type:String,
        enum:["admin","user"],
        default:"user"
    }
   
},{timestamp:true});

const User = mongoose.model("User",userSchema);
module.exports=User;