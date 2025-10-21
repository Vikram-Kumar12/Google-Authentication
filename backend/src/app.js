import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import session from "express-session";
import userRoutes from "./routes/user.routes.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", // frontend origin
    credentials: true,               // ✅ lowercase
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ limit: "1mb", extended: true }));
app.use(express.static("public"));
app.use(cookieParser());

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // local dev ke liye false
      sameSite: "lax", // agar cross-site redirect use kar rahe ho to 'none'
    },
  })
);

app.get("/", (req, res) => {
  res.send("Welcome to google authentication system api!");
});

app.use("/api/v1/auth", userRoutes);

export default app;
