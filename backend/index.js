import app from "./src/app.js";
import "dotenv/config";
import connectDB from "./src/db/db.js";
const PORT = process.env.PORT || 8000;
connectDB()
  .then(() => {
    app.listen(PORT, () =>
      console.log(`Server Started at port : http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.log("DataBase connection failed!", err);
    process.exit(1);
  });
