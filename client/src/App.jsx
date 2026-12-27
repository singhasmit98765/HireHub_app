import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";


function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch jobs from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/jobs")
      .then((response) => {
        setJobs(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching jobs:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">HireHub</h2>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/jobs">Find Jobs</a>
          <a href="/login">Login</a>
          <button className="register-btn">Register</button>
        </div>
      </nav>

      <section className="hero">
        <h1>Find Your Dream Job Today</h1>
        <p>
          Discover thousands of opportunities and take the next
          step in your career.
        </p>

        <div className="search-box">
          <input type="text" placeholder="Job title or keyword" />
          <button>Search Jobs</button>
        </div>
      </section>

      <section className="jobs-section">
        <h2>Featured Jobs</h2>
        <p className="section-subtitle">
          Explore opportunities from top companies
        </p>

        {loading ? (
          <p>Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p>No jobs available right now.</p>
        ) : (
          <div className="job-cards">
            {jobs.map((job) => (
              <div className="job-card" key={job._id}>
                <h3>{job.title}</h3>
                <p>{job.company}</p>
                <p>{job.location}</p>
                <span>{job.salary}</span>
                <button>View Details</button>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer className="footer">
        <p>© 2026 HireHub. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
