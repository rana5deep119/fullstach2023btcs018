const mongoose = require("mongoose");
const express = require("express");
const dotenv = require("dotenv");
const contactRoutes = require("./routes/contactRoutes");
const cors = require("cors");

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());
const PORT = process.env.PORT || 7000;

app.use('/api/contact',contactRoutes)

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.dburl);
        console.log("Mongoose connected successfully");
    } 
    catch (error) {
        console.error("Mongoose connection failed:", error);
    }
}

app.listen(PORT, async () => {
    console.log(`Server is running on ${PORT}`);
    await connectDb();
});