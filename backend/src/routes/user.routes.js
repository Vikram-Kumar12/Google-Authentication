import express from "express";
import passport from "../middlewares/passport.middlewares.js";
import { getUser, googleCallback, googleLoginFailed, logoutUser } from "../controller/user.controller.js";
import { isLoggedIn } from "../middlewares/auth.middlewares.js";
const userRoutes = express.Router();
userRoutes.get(
  "/login-with-google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);
userRoutes.get(
  "/login-with-google/callback",
  passport.authenticate("google", {
    failureRedirect: "/api/v1/auth/login-with-google/failed",
  }),
  googleCallback,
);

userRoutes.get("/login-with-google/failed",googleLoginFailed)
userRoutes.get("/logout",isLoggedIn, logoutUser)
userRoutes.get("/profile",isLoggedIn, getUser)
export default userRoutes;
