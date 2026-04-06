const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user-model");
const productModel = require("../models/product-model");
const { generateToken } = require("../utils/generateToken");

module.exports.registerUser = async (req,res) => {
    try{
        let {fullname,email,password} = req.body;      

        let user = await userModel.findOne({email:email});

        if(user){
            return res.status(401).send("You already have an account, please login!");
        }
        bcrypt.genSalt(10, (err,salt) => {
            // console.log(salt);
            bcrypt.hash(password, salt, async (err,hash) => {
                // console.log(hash);
                if(err)  return res.status(500).json({message:"Error hashing password",error:err.message});
                else {
                    let user = await userModel.create({
                        fullname,
                        email,
                        password: hash  
                    });

                    let token = generateToken(user);

                    // console.log(token);

                    res.cookie("token",token);
                    res.status(201).send("user created succfully");
                }
            });
        });
    }
    catch(error){
        res.status(500).json({message:"Error registering user",error:error.message}); 
    }
}

module.exports.loginUser = async (req,res) => {
    let { email , password } = req.body;
    let user = await userModel.findOne({email:email});

    if(!user){
        return res.status(401).send("Wrong email or password!");
    }

    bcrypt.compare(password,user.password, async (err,result) => {
        // res.send(result);

        if(result){
            let token = generateToken(user);
            let products = await productModel.find();
            res.cookie("token",token);
            res.render("shop", {products});
        }
        else{
            return res.status(401).send("Wrong email or password!");
        }
    });

    
    // res.status(202).send("User found !",user.fullname);
}

module.exports.logout = function (req,res){
    res.cookie("token","");
    res.redirect("/");
}