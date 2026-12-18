
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const studyRoutes = require("./routes/studyRoutes");
const preferenceRoutes = require("./routes/preferenceRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/study", studyRoutes);
app.use("/api/preferences", preferenceRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Smart Study Planner API is running!");
});

// Server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch((error) => {
    console.error("Database connection failed:", error);
});
