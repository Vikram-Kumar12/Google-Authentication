import "dotenv/config";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { loginWithGoogle } from "../controller/user.controller.js";

const googleStrategy = new GoogleStrategy(
  {
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
  },
  async (accessToken, refreshToken, profile, done) => {
    console.log("1");
    try {
      console.log("2");
      loginWithGoogle(profile, done);
    } catch (error) {
      console.log("3");
      return done(error, null);
    }
  }
);
export default googleStrategy;
