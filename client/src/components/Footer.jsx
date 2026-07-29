import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-section brand">
          <h2>
            Live<span>Poll</span>
          </h2>

          <p>
            Create live polls, collect instant votes and watch
            real-time results with your audience.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/create">Create Poll</Link>
        </div>

        {/* Features */}
        <div className="footer-section">
          <h3>Features</h3>

          <p>⚡ Real Time Voting</p>
          <p>📊 Live Results</p>
          <p>🔒 Secure Polls</p>
          <p>🌎 Community Voting</p>
        </div>

        {/* Social */}
        <div className="footer-section">
          <h3>Follow Us</h3>

          <div className="social-links">
            <a href="www.github.com/themandipkumar" target="_blank">GitHub</a>
            <a href="www.x.com/themandipkumar"  target="_blank">Twitter</a>
            <a href="www.linkedin.com/themandipkumar"  target="_blank">LinkedIn</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} LivePoll. 
          Made with ❤️ by Mandip Kumar
        </p>
      </div>
    </footer>
  );
};

export default Footer;