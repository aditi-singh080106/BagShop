const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/scatch").then(()=>{
    console.log("connected to database");
}).catch((err)=>{
    console.error
    (err.message);
});


module.exports = mongoose.connection;