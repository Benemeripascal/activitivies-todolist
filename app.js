const express = require("express");
const expressEjsLayouts = require("express-ejs-layouts");
const mongoose = require("mongoose");
const listRouter = require("./router/todoRouter");
const bodyParser = require("body-parser");
const flash = require("connect-flash");
const session = require("express-session");
const passport = require("passport");
const app = express();

require('./config/passport')(passport);


app.set("view engine", "ejs");
app.use(express.json());

app.use(express.static("css"));
app.use(bodyParser.urlencoded({extended:true}))

app.use(session({
  secret:"secrete",
  resave:false,
  saveUninitialized:false
}));
app.use(passport.initialize());
app.use(passport.session());
app.use(flash());


app.use((req, res, next)=>{
  res.locals.success_msg = req.flash("success_msg");
   res.locals.warning_msg = req.flash("warning_msg");
  res.locals.error_msg = req.flash("error_msg");
  res.locals.error = req.flash("error");
  next();
})


const dburl = "mongodb://localhost/todoList";
mongoose.connect(dburl, { UseNewUrlParser: true })
.then(()=>{
  console.log("db connected")
})
.catch((err)=>{
  console.log(err)
})
// creating a listening request
app.listen(8000, console.log("listening to request on port 8000"));

app.use("/", listRouter)


