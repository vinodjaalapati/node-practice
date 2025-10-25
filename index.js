const express = require("express");
const cors = require("cors");
const fs = require("fs");
const app = express();

require("dotenv").config();
const MongoDB_URI = process.env.MONGODB_URI;
const PORT = process.env.PORT;

const connectDB = require("./connection");

const routes = require("./routes/userRoute");
const logRequest = require("./middlewares/index")
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Connection to MongoDB
connectDB(MongoDB_URI)
.then(() => console.log("Connected to MongoDB"))
.catch((err) => console.error("Failed to connect to MongoDB", err));

//middlewares
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(logRequest("./logs/file.txt"));

//routes
app.use("/users", routes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = app;