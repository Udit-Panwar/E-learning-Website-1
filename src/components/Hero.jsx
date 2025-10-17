import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Learn Without <span className="highlight">Limits</span>
        </h1>
        <p className="hero-subtitle">
          Discover thousands of courses from world-class instructors and enhance your skills today.
        </p>
        <div className="hero-buttons">
          <Link to="/courses" className="btn btn-primary">
            Explore Courses
          </Link>
          <Link to="/about" className="btn btn-secondary">
            Learn More
          </Link>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <h3>10K+</h3>
            <p>Students</p>
          </div>
          <div className="stat">
            <h3>500+</h3>
            <p>Courses</p>
          </div>
          <div className="stat">
            <h3>100+</h3>
            <p>Instructors</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;