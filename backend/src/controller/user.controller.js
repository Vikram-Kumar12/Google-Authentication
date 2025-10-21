import User from "../model/user.model.js";

const generateAccessAndRefreshTokens = async (userId) => {
  try {
    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save();

    return { accessToken, refreshToken };
  } catch (error) {
    console.log("Something went wrong while generating refresh and access tokens", error);
    return { accessToken: null, refreshToken: null }; // Prevent undefined
  }
};

const loginWithGoogle = async (userData, cb) => {
  try {
    console.log("4");
    
    console.log("userData :", userData);
    const userDataConverted = JSON.parse(JSON.stringify(userData));
    // console.log("userDataConverted :", userDataConverted);

    const data = userDataConverted._json;
    console.log("data :", data);
    const { name, email, picture, sub } = data;
    console.log("data name :", name);
    console.log("data email :", email);
    console.log("data picture :", picture);
    console.log("data sub :", sub);

    const provider = userDataConverted.provider;
    console.log("provider :", provider);

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("5");
      
      return cb(null, existingUser);
    } else {
      const newUser = await User.create({
        name: name,
        email: email,
        profileImage: picture,
      });
      console.log("6");
      cb(null, newUser);
    }
  } catch (error) {
    console.error("Error in loginWithGoogle :", error);
    return cb(error);
  }
};
const googleCallback = async (req, res, next) => {
  try {
    console.log("11");
    
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const user = req.user;
    console.log("user :", user);
    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
      user._id
    );
    const options = {
      httpOnly: true,
      secure: true,
    };
    const loggedInUser = await User.findById(user._id).select(
      "-password -refreshToken"
    );
    // console.log("loggedInUser :", loggedInUser);
    
    req.logout((err) => {
      if (err) {
        console.error("Error logging out the session:", err);
        return res.status(500).json({ message: "Internal Server Error" });
      }
      res
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options);
      
      res.redirect(process.env.FRONTEND_URL);
    });
  } catch (error) {
    console.error("Error in Google Callback:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const googleLoginFailed = (req, res) => {
  res.status(400).json({ message: "user authentication failed" });
};
const logoutUser = async (req, res) => {
  const user = req.user;
  try {
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
    const loggedInUser = await User.findByIdAndUpdate(user._id, {
      refreshToken: null,
    });
    return res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    console.error("Error in logout user:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
const getUser = async (req, res) => {
  console.log("req :",req.user);
  
  return res.status(200).json(req.user);
};

export {
  loginWithGoogle,
  googleCallback,
  googleLoginFailed,
  logoutUser,
  getUser,
};
