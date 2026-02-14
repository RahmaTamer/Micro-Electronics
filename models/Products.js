const mongoose =require ("mongoose");
const productSchema =new mongoose.Schema({

name: {
        type: String,
        required: true,
        trim: true 
    },
    price: {
        type: Number,
        required: true,
        min: 0 
    },
    stock: {
        type: Number,
        required: true,
        default: 0
    },

},{timestamp:true});


const Products = mongoose.model("Products",productSchema);
module.exports=Products;