const mongoose = require("mongoose");


const ownerSchema = mongoose.Schema({
    fullname:{
        type:String,
        minLength:3,
        trim:true,
        required:true,
    },
    email:String,
    password:String,
    phone:Number,
    address:String,
    products:{
        type:Array,
        default:[]
    },
    picture:String,
    gstin:String
});

module.exports = mongoose.model("owner", ownerSchema);