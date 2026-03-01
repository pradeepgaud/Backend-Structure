import dotenv from "dotenv";
import connectDB from "./src/db/db.js";

dotenv.config();

connectDB()
  .then(() => {
    app.listen(process.env.PORT);
    console.log(`server in running at port :${PORT}`)
  })
  .catch((error) => {
    console.log("Mongodb connections failed !!!", error);
  });

// import mongoose from "mongoose";
// import { DB_NAME } from "./constanta.js";

/*

import express from "express";
const app = express()


;(async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
    app.on("error", (error) => {
      console.log("ERROR:", error);
      throw error;
    });

    app.listen(process.env.PORT,() =>{
      console.log(`App is Listening on Port ${
        process.env.PORT
      }`)
    })
  } catch (error) {
    console.error("ERROR:", error);
  }
})();

// ;(async () => {})()    ifi fnc


*/
