const mongoose = require("mongoose");
const config = require("config");
const dbgr = require("debug")("development:mongoose");



mongoose.connect(`${config.get("MONGODB_URI")}`).then(()=>{
    dbgr("connected to database");
}).catch((err)=>{
    console.error
    (err.message);
});


module.exports = mongoose.connection;