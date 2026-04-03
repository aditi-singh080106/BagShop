const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
    image:String,
    name:String,
    price:Number,
    discount:{

    },
    bgcolor:String,
    panelcolor:String,
    textcolorl:String
});

module.exports = mongoose.model("product", productSchema);