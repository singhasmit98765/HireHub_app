import { GoogleLogin } from "@react-oauth/google";
import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [search, setSearch] = useState("React Developer");
  const [country, setCountry] = useState("India");
  const [jobType, setJobType] = useState("All");

  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState(
  JSON.parse(sessionStorage.getItem("user") || "null")
);

const filteredJobs = jobs.filter((job) => {
  const matchesSearch = job.title
    ?.toLowerCase()
    .includes(search.toLowerCase());

  const matchesCountry =
    country === "All" ||
    job.location?.toLowerCase().includes(country.toLowerCase());

  const matchesJobType =
    jobType === "All" ||
    job.jobType?.toLowerCase() === jobType.toLowerCase();

  return matchesSearch && matchesCountry && matchesJobType;
});
  
  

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
const handleGoogleSuccess = async (credentialResponse) => {
  try {
    setMessage("Signing in with Google...");

    const response = await fetch(
      "http://localhost:5000/api/auth/google",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          credential: credentialResponse.credential
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Google login failed");
    }

    sessionStorage.setItem("token", data.token);
    sessionStorage.setItem("user", JSON.stringify(data.user));

    setUser(data.user);
    setMessage("");
    setCurrentPage("home");

  } catch (error) {
    setMessage(error.message || "Google login failed");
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
    <div className="app auth-layout">
      <Navbar />

      <main className="auth-container">
        <section className="auth-card">

          <div className="auth-logo">H</div>

          <h1>
            {currentPage === "login"
              ? "Welcome Back!"
              : "Create Account"}
          </h1>

          <p className="auth-subtitle">
            {currentPage === "login"
              ? "Sign in to discover your next career opportunity."
              : "Join HireHub and find your dream job."}
          </p>

          <form onSubmit={handleAuth}>

            {currentPage === "register" && (
              <div className="auth-field">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="auth-field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>

            <button className="auth-submit" type="submit">
              {currentPage === "login" ? "Login" : "Create Account"}
            </button>

          </form>
{currentPage === "login" && (
  <div className="google-login">
    <p className="google-divider">OR CONTINUE WITH</p>

    <GoogleLogin
      onSuccess={handleGoogleSuccess}
      onError={() => {
        setMessage("Google login was unsuccessful. Please try again.");
      }}
      theme="outline"
      size="large"
      text="continue_with"
      shape="rectangular"
      width="320"
    />
  </div>
)}
          {message && (
            <p className="auth-message">{message}</p>
          )}

          <p className="auth-switch">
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
      </main>

      <footer className="footer">
        <p>© 2027 HireHub. All rights reserved.</p>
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
  <input
    type="text"
    placeholder="Job title or keyword"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <button onClick={() => setCurrentPage("home")}>
    Search Jobs
  </button>
  <select
  value={country}
  onChange={(e) => setCountry(e.target.value)}
>
  <option value="All">All Countries</option>
  <option value="India">India</option>
  <option value="United States">United States</option>
  <option value="United Kingdom">United Kingdom</option>
</select>

<select
  value={jobType}
  onChange={(e) => setJobType(e.target.value)}
>
  <option value="All">All Job Types</option>
  <option value="Full-time">Full-time</option>
  <option value="Internship">Internship</option>
  <option value="Remote">Remote</option>
</select>
</div>
      </section>

      <section className="job-details-page auth-page">
        <h2>Featured Jobs</h2>
        <p className="section-subtitle">
          Explore opportunities from top companies
        </p>

        {loading ? (
          <p>Loading jobs...</p>
       ) : filteredJobs.length === 0 ? (
  <div className="no-jobs">
    <h3>No jobs found!</h3>
    <p>Try another keyword or change your filters.</p>
    <button onClick={() => {
      setSearch("");
      setCountry("All");
      setJobType("All");
    }}>
      Clear Filters
    </button>
  </div>
) : (
          <div className="job-cards">
            {filteredJobs.map((job) => (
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
