import passport from "passport";
import googleStrategy from "../passport/googleStrategy.js";

passport.use(googleStrategy)

passport.serializeUser((userData,done)=>{
    console.log("7");
    
    if(userData){
        console.log("8");
        done(null,userData);
    }else{
        console.log("9");
        done (new Error("No user found!"),null)
    }
})
passport.deserializeUser((user,done)=>{
    console.log("10");
    done(null,user)
})
export default passport;