
import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);

  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState(
    JSON.parse(sessionStorage.getItem("user") || "null")
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  // Fetch jobs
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

  // Register and Login
  const handleAuth = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const endpoint =
        currentPage === "register" ? "register" : "login";

      const data =
        currentPage === "register"
          ? { name, email, password }
          : { email, password };

      const response = await axios.post(
        `http://localhost:5000/api/auth/${endpoint}`,
        data
      );

      if (currentPage === "register") {
        setMessage("Registration successful! Please login.");
        setCurrentPage("login");
        setName("");
        setPassword("");
      } else {
        sessionStorage.setItem("token", response.data.token);
        sessionStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        setUser(response.data.user);
        setMessage("");
        setPassword("");
        setCurrentPage("home");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    }
  };

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    setUser(null);
    setCurrentPage("home");
    setSelectedJob(null);
  };

  // Navbar
  const Navbar = () => (
    <nav className="navbar">
      <h2 className="logo">HireHub</h2>

      <div className="nav-links">
        <button onClick={() => {
          setCurrentPage("home");
          setSelectedJob(null);
        }}>
          Home
        </button>

        <button onClick={() => {
          setCurrentPage("home");
          setSelectedJob(null);
        }}>
          Find Jobs
        </button>

        {user ? (
          <>
            <span>Welcome, {user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <button onClick={() => {
              setMessage("");
              setCurrentPage("login");
            }}>
              Login
            </button>

            <button
              className="register-btn"
              onClick={() => {
                setMessage("");
                setCurrentPage("register");
              }}
            >
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  );

  // Login and Register pages
  if (currentPage === "login" || currentPage === "register") {
    return (
      <div className="app">
        <Navbar />

        <section className="job-details-page">
          <h1>
            {currentPage === "login"
              ? "Login to HireHub"
              : "Create Your Account"}
          </h1>

          <form onSubmit={handleAuth}>
            {currentPage === "register" && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password (minimum 8 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />

            <button type="submit">
              {currentPage === "login" ? "Login" : "Register"}
            </button>
          </form>

          {message && <p>{message}</p>}

          <p>
            {currentPage === "login"
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              onClick={() => {
                setMessage("");
                setCurrentPage(
                  currentPage === "login" ? "register" : "login"
                );
              }}
            >
              {currentPage === "login" ? "Register" : "Login"}
            </button>
          </p>
        </section>

        <footer className="footer">
          <p>© 2026 HireHub. All rights reserved.</p>
        </footer>
      </div>
    );
  }

  // Job details page
  if (selectedJob) {
    return (
      <div className="app">
        <Navbar />

       <section className="job-details-page auth-page">
          <button onClick={() => setSelectedJob(null)}>
            ← Back to Jobs
          </button>

          <h1>{selectedJob.title}</h1>
          <h3>{selectedJob.company}</h3>

          <p><strong>Location:</strong> {selectedJob.location}</p>
          <p><strong>Salary:</strong> {selectedJob.salary}</p>

          <h3>Job Description</h3>
          <p>{selectedJob.description}</p>

          <button
            className="apply-btn"
            onClick={() => {
              if (!user) {
                setCurrentPage("login");
              } else {
                alert("You are logged in! Job application functionality is coming next.");
              }
            }}
          >
            Apply Now
          </button>
        </section>

        <footer className="footer">
          <p>© 2026 HireHub. All rights reserved.</p>
        </footer>
      </div>
    );
  }

  // Home page
  return (
    <div className="app">
      <Navbar />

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

      <section className="job-details-page auth-page">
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

                <button onClick={() => setSelectedJob(job)}>
                  View Details
                </button>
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
