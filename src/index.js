const express = require("express");
const dotenv = require("dotenv").config();
const dbConnect = require("./config/dbConnect.js");
const authRoutes = require("./routes/authRoutes.js");
const userRoutes = require("./routes/userRoutes.js");

dbConnect();

const app = express();

//Middleware

app.use(express.json());

//Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

//St the Server

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server Listening to Port ${PORT}`);
});
