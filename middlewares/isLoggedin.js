const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");

module.exports = async function(req,res,next){

    if(!req.cookies.token){
        req.flash("error","you need a login first");
        return res.redirect("/");
    }

    try{
        let decodeed = jwt.verify(req.cookies.token,process.env.JWT_KEY);
        let user = await userModel.findOne({email:decodeed.email}).select("-password");

        req.user=user;
        next();
    }
    catch(err){
        req.flash("error","Something went wrong...");
        res.redirect("/");
    }
}