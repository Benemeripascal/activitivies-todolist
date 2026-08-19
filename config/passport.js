const localStrategy = require('passport-local').Strategy
const bycrypt = require("bcryptjs");
const findUser = require("../model/listUserschema");
module.exports = function (passport){
    passport.use(
        new localStrategy({
            usernameField:'email'},
            (email,password, done)=>{
                findUser.findOne({email:email})
                .then(user=>{
                    
                    if(!user){
                        return done(null, false,{message:"Incorrect Username or email"})
                    }

                    bycrypt.compare(password, user.password, (err, isMatch)=>{
                        if (err) throw err;
                        if(isMatch){
                            return done(null, user);
                        }else{
                            return done(null, false, {message:"incorrect username or pasword"})
                        }
                    })
                })
                .catch((err)=>console.log(err))

        })
    );
    passport.serializeUser((user, done)=>{
        done(null, user.id);
    })
    passport.deserializeUser((id, done)=>{
       findUser.findById(id,(err,user)=>{
        done(err, {id:user.id,email:user.email});
        
       }) 
    })
}
