const express = require("express");
const router = express.Router();
const prodcuts = require("../models/product-model");
const isLoggedin = require("../middlewares/isLoggedin");
const productModel = require("../models/product-model");

router.get("/",function(req,res){
    let error = req.flash("error");
    res.render("index",{error});
});

router.get("/shop",isLoggedin, async (req,res) => {
    let products = await productModel.find();
    res.render("shop",{ products });
});

router.get("/logout",isLoggedin , function(req,res){
    res.send();
});

module.exports=router;