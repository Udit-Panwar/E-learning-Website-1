import React from 'react';
import Hero from '../components/Hero';
import CourseCard from '../components/CourseCard';
import { coursesData } from '../data/coursesData';
import './Home.css';

function Home() {
  const featuredCourses = coursesData.slice(0, 3);

  return (
    <div className="home">
      <Hero />
      
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose EduLearn?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎓</div>
              <h3>Expert Instructors</h3>
              <p>Learn from industry professionals with years of real-world experience.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⏰</div>
              <h3>Learn at Your Pace</h3>
              <p>Study whenever and wherever you want with lifetime access to courses.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Get Certified</h3>
              <p>Earn certificates upon completion to showcase your achievements.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>Community Support</h3>
              <p>Join a community of learners and get help when you need it.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="courses-section">
        <div className="container">
          <h2 className="section-title">Featured Courses</h2>
          <p className="section-subtitle">Start learning with our most popular courses</p>
          <div className="courses-grid">
            {featuredCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="view-all-btn-container">
            <a href="/courses" className="view-all-btn">View All Courses</a>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Start Your Learning Journey Today!</h2>
            <p>Join thousands of students learning new skills every day</p>
            <a href="/courses" className="cta-btn">Get Started Now</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;