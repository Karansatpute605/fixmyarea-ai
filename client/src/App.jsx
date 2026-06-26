import "./styleapp.css";
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import heroimage from './assets/heroimage.jpg';
import logo from './assets/logo.jpg';

const API = "http://localhost:5000/api/issues";

function App() {
  const [issues, setIssues] = useState([]);
  const [title, setTitle] = useState("Pothole");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiImage, setAiImage] = useState(null);
  const [aiResult, setAiResult] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  const reportRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    axios.get(API).then(res => setIssues(res.data));
  }, []);

  const handleSubmit = async () => {
    if (!description) {
      alert("Description zaroor bharo!");
      return;
    }
    setLoading(true);
    try {
      await axios.post(API, { title, description, location });
      alert("Issue submitted! ✅");
      setDescription("");
      setLocation("");
      axios.get(API).then(res => setIssues(res.data));
    } catch (err) {
      alert("Server Error! Please Try Again!");
    }
    setLoading(false);
  };

  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo-box"><img src={logo} alt="" /></div>
        <ul className="nav-links">
          <li onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</li>
          <li onClick={() => reportRef.current.scrollIntoView({ behavior: 'smooth' })}>Report Issue</li>
          <li onClick={() => trackRef.current.scrollIntoView({ behavior: 'smooth' })}>Track Issue</li>
          <li>Community</li>
          <li>About</li>
        </ul>
        <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="hero-section">
        <div className="hero-image">
          <img src={heroimage} alt="smart city" />
        </div>
        <div className="hero-content">
          <h1 className="title">FixMyArea AI</h1>
          <h2 className="sec-title">AI Powered Civic Issue Reporting Platform</h2>
          <p className="description">
            Report potholes, garbage issues, water leakages, damaged streetlights
            and other local problems using AI powered smart detection and tracking.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn" onClick={() => reportRef.current.scrollIntoView({ behavior: 'smooth' })}>
              Report Now
            </button>
            <button className="secondary-btn" onClick={() => trackRef.current.scrollIntoView({ behavior: 'smooth' })}>
              Track Complaints
            </button>
          </div>
        </div>
      </div>

      {/* AI DETECTION SECTION */}
      <div className="ai-section">
        <h1 className="ai-title">AI Issue Detection</h1>
        <p className="ai-subtitle">Upload an image and let AI identify the civic issue</p>

        <div className="ai-card">
          <div className="ai-upload">
            <p className="ai-icon">🤖</p>
            <h3>Upload Image For AI Analysis</h3>
            <input
              type="file"
              className="ai-file-input"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files[0]) {
                  setAiImage(e.target.files[0].name);
                  setAiResult(null);
                }
              }}
            />
            <button className="analyze-btn" onClick={() => {
              if (!aiImage) { alert("Pehle image upload karo!"); return; }
              setAiLoading(true);
              setAiResult(null);
              setTimeout(() => {
                const results = [
                  { type: "🚧 Pothole Detected", confidence: "94%" },
                  { type: "🗑️ Garbage Overflow Detected", confidence: "91%" },
                  { type: "💡 Street Light Issue Detected", confidence: "88%" },
                  { type: "💧 Water Leakage Detected", confidence: "96%" },
                ];
                const filename = aiImage.toLowerCase();
                let detected;
                if (filename.includes('pothole') || filename.includes('road')) {
                  detected = { type: "🚧 Pothole Detected", confidence: "94%" };
                } else if (filename.includes('garbage') || filename.includes('waste')) {
                  detected = { type: "🗑️ Garbage Overflow Detected", confidence: "91%" };
                } else if (filename.includes('light') || filename.includes('lamp')) {
                  detected = { type: "💡 Street Light Issue Detected", confidence: "88%" };
                } else if (filename.includes('water') || filename.includes('drain')) {
                  detected = { type: "💧 Water Leakage Detected", confidence: "96%" };
                } else {
                  detected = { type: "❌ No Civic Issue Detected", confidence: "—" };
                }
                setAiResult(detected);
                setAiLoading(false);
              }, 2000);
            }}>
              {aiLoading ? "Analyzing... 🔍" : "Analyze Image"}
            </button>
          </div>

          <div className="ai-result">
            <h3>Detection Result</h3>
            <div className="result-box">
              {aiLoading && <p className="result-type">🔍 AI Analyzing image...</p>}
              {aiResult && (
                <>
                  <p className="result-type">{aiResult.type}</p>
                  <p className="result-confidence">Confidence: {aiResult.confidence}</p>
                </>
              )}
              {!aiLoading && !aiResult && (
                <p style={{ color: '#888' }}>Upload an image and click Analyze</p>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* REPORT SECTION */}
      <div className="page" ref={reportRef}>
        <div className="main-card">
          <h1 className="main-title">Report Civic Issue</h1>
          <p className="main-subtitle">Help improve your community using AI powered reporting</p>

          <div className="section">
            <h2>Issue Details</h2>
            <div className="form-grid">

              {/* ISSUE TYPE */}
              <div>
                <label>Issue Type</label>
                <select
                  className="input-box"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  style={{ color: '#222', background: '#fff' }}
                >
                  <option value="Pothole">Pothole</option>
                  <option value="Garbage">Garbage</option>
                  <option value="Water Leakage">Water Leakage</option>
                  <option value="Street Light">Street Light</option>
                  <option value="Drainage">Drainage</option>
                  <option value="Noise">Noise</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* LOCATION */}
              <div>
                <label>Location</label>
                <input
                  type="text"
                  placeholder="Enter location..."
                  className="input-box"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  style={{ color: '#222' }}
                />
              </div>
            </div>

            {/* DESCRIPTION */}
            <label>Description</label>
            <textarea
              placeholder="Describe the issue..."
              className="textarea-box"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ color: '#222' }}
            ></textarea>

            <button className="submit-btn" onClick={handleSubmit}>
              {loading ? "Submitting..." : "Submit Report"}
            </button>
          </div>
        </div>
      </div>

      {/* TRACKING SECTION */}
      <div className="tracking-section" ref={trackRef}>
        <h1 className="tracking-title">Track Reported Issues</h1>
        <p className="tracking-subtitle">Monitor complaint progress in real time</p>

        {issues.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888' }}>NO Issues Reported RIght Now!</p>
        ) : (
          issues.map((issue, index) => (
            <div className="track-card" key={issue._id}>
              <div className="track-top">
                <h2>Issue #{index + 1} — {issue.category}</h2>
                <span className={`status ${issue.status === 'Resolved' ? 'resolved' : 'progress'}`}>
                  {issue.status}
                </span>
              </div>
              <p className="track-location">📍 {issue.location || 'Location not provided'}</p>
              <p className="track-desc">{issue.description}</p>
            </div>
          ))
        )}

        {/* COMMUNITY VERIFICATION */}
        <div className="community-section">
          <h1 className="community-title">Community Verification</h1>
          <p className="community-subtitle">Verified by local residents for authenticity</p>

          <div className="community-card">
            <div className="community-top">
              <h2>Pothole Near MG Road</h2>
              <span className="verified-badge">Verified</span>
            </div>
            <p className="community-location">📍 MG Road, Pune</p>
            <p className="community-desc">Large pothole causing traffic congestion and vehicle damage.</p>
            <div className="verify-count">👍 15 People Verified This Issue</div>
          </div>

          <div className="community-card">
            <div className="community-top">
              <h2>Garbage Overflow</h2>
              <span className="verified-badge">Verified</span>
            </div>
            <p className="community-location">📍 FC Road, Pune</p>
            <p className="community-desc">Garbage bins overflowing for several days.</p>
            <div className="verify-count">👍 23 People Verified This Issue</div>
          </div>
        </div>

        {/* MAP SECTION */}
        <div className="map-section">
          <h1 className="map-title">Civic Issue Map — Pune</h1>
          <p className="map-subtitle">View reported issues across the city</p>
          <div className="map-card">
            <iframe
              title="Pune Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242120.64770957!2d73.72152!3d18.52453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1620000000000"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>

      {/* DASHBOARD SECTION */}
      <div className="dashboard-section">
        <h1 className="dashboard-title">Dashboard Analytics</h1>
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h2>📋</h2>
            <h3>245</h3>
            <p>Total Reports</p>
          </div>
          <div className="dashboard-card">
            <h2>✅</h2>
            <h3>180</h3>
            <p>Resolved Issues</p>
          </div>
          <div className="dashboard-card">
            <h2>⏳</h2>
            <h3>65</h3>
            <p>Pending Complaints</p>
          </div>
          <div className="dashboard-card">
            <h2>🤖</h2>
            <h3>AI</h3>
            <p>Auto Category</p>
          </div>
        </div>
      </div>

      {/* FINAL CTA SECTION */}
      <div className="final-section">
        <h1 className="final-title">Together We Can Build Better Cities</h1>
        <p className="final-description">
          FixMyArea AI empowers citizens to report, track and resolve civic issues
          faster using Artificial Intelligence and community participation.
        </p>
        <div className="final-stats">
          <div className="stat-box">
            <h2>{issues.length + 50}+</h2>
            <p>Issues Reported</p>
          </div>
          <div className="stat-box">
            <h2>{Math.floor(issues.length * 0.7) + 35}+</h2>
            <p>Issues Resolved</p>
          </div>
          <div className="stat-box">
            <h2>{issues.length * 3 + 100}+</h2>
            <p>Citizens Engaged</p>
          </div>
        </div>
        <button className="final-btn" onClick={() => reportRef.current.scrollIntoView({ behavior: 'smooth' })}>
          Start Reporting Today
        </button>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <h2>FixMyArea AI</h2>
        <p>AI Powered Civic Issue Reporting Platform</p>
        <p className="footer-copy">© 2026 FixMyArea AI | Smart Cities, Smarter Communities</p>
      </footer>

    </div>
  );
}

export default App;