require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");


const app = express();
app.use(express.json());


const PORT = process.env.PORT || 3000;

async function ConnectDB() {
  
try {
  await mongoose.connect(process.env.DB_URL)
  console.log(process.env.DB_URL);
  
  console.log("MongoDB Connected");
  
} catch (error) {
  console.log(err);
}

}
ConnectDB();

const bookRoutes = require("./routes/bookRoutes");
app.use("/api", bookRoutes);

app.listen(3000, () => console.log("Library Server Running"));
