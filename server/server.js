const cors = require("cors");
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const Job = require("./models/Job");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to HireHub Job Portal!");
});

// Test API route
app.get("/api/test", (req, res) => {
    res.json({
        message: "HireHub API is working!",
        status: "Success"
    });
});

// Get all jobs from MongoDB
app.get("/api/jobs", async (req, res) => {
    try {
        const jobs = await Job.find();

        res.json(jobs);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching jobs",
            error: error.message
        });
    }
});


// Add a new job to MongoDB
console.log("POST JOB ROUTE LOADED");
app.post("/api/jobs", async (req, res) => {
    try {
        console.log("POST REQUEST RECEIVED!");
        const newJob = new Job(req.body);

        const savedJob = await newJob.save();

        res.status(201).json(savedJob);
    } catch (error) {
        res.status(500).json({
            message: "Error adding job",
            error: error.message
        });
    }
});

// Start server
const startServer = async () => {
    await connectDB();

    app.listen(5000, () => {
        console.log("Server is running at http://localhost:5000");
    });
};

startServer();
