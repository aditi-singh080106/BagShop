const express = require("express");
const app = express();
const cookiParser = require("cookie-parser");
const path = require("path");
const db = require("./config/mongoose-connection");
const expressSession = require("express-session");
const flash = require("connect-flash");

require("dotenv").config();// iss line se .env file ke andar jo bhi environment variable hai wo load ho jayenge process.env ke andar

const ownersRouter = require("./routes/ownersRouter");
const usersRouter = require("./routes/usersRouter");
const productsRouter = require("./routes/productsRouter");
const indexRouter = require("./routes/index");

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookiParser());
app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","ejs");
app.use(
    expressSession({
        resave:false,
        saveUninitialized:false,
        secret:process.env.EXPRESS_SESSION_SECRET,
    })
);
app.use(flash());

app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    next();
});


app.use("/",indexRouter);
app.use("/owners" ,ownersRouter);
app.use("/users",usersRouter);
app.use("/products",productsRouter);


// 


app.listen(3000, () => {
    console.log("Server is  running http://localhost:3000");
});