
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    company: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },
    country: {
    type: String,
    default: "India"
},

jobType: {
    type: String,
    default: "Full-time"
},

    salary: {
        type: String
    },

    description: {
        type: String,
        required: true
    }
});

const Job = mongoose.model("Job", jobSchema);

module.exports = Job;
