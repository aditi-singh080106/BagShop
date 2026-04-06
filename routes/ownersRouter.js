const express = require("express");
const router = express.Router();
const dotenv = require("dotenv");
dotenv.config();
const ownerModel = require("../models/owner-model");


router.get("/", function(req,res){
    res.send("Owners Router");
});

console.log(process.env.NODE_ENV);
if(process.env.NODE_ENV === "development"){

    router.post("/create", async function (req,res)  {
    let owner =  await ownerModel.find();
    if(owner.length > 0){
        return res.status(502).send("Owner already exists");
    }
    else {
        let { fullname,email,password} = req.body;
        let createdOwner = await ownerModel.create({
            fullname,
            email,
            password
        });
        res.status(201).send("Owner created successfully",createdOwner);
    }
});
}

router.get("/admin",function(req,res){
    let success = req.flash("success");
    res.render("createproducts");
});




module.exports = router;