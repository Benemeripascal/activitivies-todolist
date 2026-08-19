const express = require("express");
const listRouter = express.Router();
const todolist = require("../model/todoSchema");
const newuser = require("../model/listUserschema");
const passport = require("passport");
const { render } = require("ejs");
const { getAllTasks, createNewTask, allRecords, deleteTasks, updateCompleteTasks } = require("../midware/midwares");
const bcrypt = require("bcryptjs");
const { ensureAuthentication } = require("../config/authenticate");



// geting the list from the db
listRouter.get("/", ensureAuthentication, getAllTasks);
// loging route
listRouter.get("/login", (req, res) => {

    res.render("login");
   

});
// login users
listRouter.post("/login",  (req,res, next)=>{ 
   passport.authenticate('local',{
          successRedirect:'/',
          failureRedirect:'/login',
          failureFlash: true
      })(req, res, next)
})

// sign up render page
listRouter.get("/register", (req, res)=>{
    res.render("newregister")
})

listRouter.post("/register", (req, res) => {
  const {email, password, compwd}= req.body
    let errors = {}
    if(email == ""|| password=="" || compwd ==""){
      errors.message ="all Fields are required";
      return res.render("newregister", {
        errors,
      });
    }
    if(password !== compwd){
      errors.compare = "password do not match";
    }
    if(password.length <7){
      
       errors.password = "password must at lest be 6 characters";
    }
  
  
    if (Object.keys(errors).length > 0) {
      return res.render("newregister", {
        errors,
        password,
        compwd,
        email,
      });
    }
      // checking if the user already exist
      newuser.findOne({ email: email }).then((user) => {
        if (user) {
          errors.exist = "user already exist";
          return res.render("newregister", {
            errors,
            password,
            compwd,
            email,
          });
        } else {
          // saving the new user to the database
          const newlistUser = new newuser({
            email,
            password,
          });

          // hashing the password
          bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(newlistUser.password, salt, (err, hash) => {
              if (err) throw err;
              newlistUser.password = hash;
              newlistUser
                .save()
                .then((user) => {
                   req.flash("success_msg", " you are now registered"); 
                  res.redirect("/login")
                })
                .catch((err) => console.log(err));
            });
          });
        }
      });
  
});

// logout Controller
listRouter.get("/logout", (req,res)=>{
 req.logout();
 req.flash("success_msg", "you have logout");
 res.redirect("/login")
})


// fetching all records
listRouter.get("/allRecords", ensureAuthentication, allRecords);
// creating of new todolist
listRouter.post("/newList",ensureAuthentication, createNewTask);
// Deleting tasks from the database
listRouter.get("/task/:id",ensureAuthentication, deleteTasks)
// updating the the todolist
listRouter.get("/taskupdate/:id", ensureAuthentication, updateCompleteTasks);
module.exports = listRouter;
