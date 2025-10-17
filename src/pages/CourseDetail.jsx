/* 
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { coursesData } from '../data/coursesData';
import './CourseDetail.css';

function CourseDetail() {
  const { id } = useParams();
  const course = coursesData.find(c => c.id === parseInt(id));

  if (!course) {
    return (
      <div className="course-not-found">
        <h2>Course Not Found</h2>
        <Link to="/courses" className="back-btn">Back to Courses</Link>
      </div>
    );
  }

  return (
    <div className="course-detail">
      <div className="course-detail-header">
        <div className="container">
          <Link to="/courses" className="back-link">← Back to Courses</Link>
          <div className="header-content">
            <div className="header-info">
              <span className="course-category">{course.category}</span>
              <h1>{course.title}</h1>
              <p className="course-description">{course.description}</p>
              <div className="course-meta">
                <span>⭐ {course.rating} Rating</span>
                <span>👥 {course.students} Students</span>
                <span>⏱️ {course.duration}</span>
                <span>📚 {course.lessons} Lessons</span>
              </div>
              <div className="instructor-info">
                <span className="instructor-label">Instructor:</span>
                <span className="instructor-name">{course.instructor}</span>
              </div>
            </div>
            <div className="header-card">
              <img src={course.image} alt={course.title} />
              <div className="card-content">
                <h2 className="price">${course.price}</h2>
                <button className="enroll-btn">Enroll Now</button>
                <button className="cart-btn">Add to Cart</button>
                <div className="includes">
                  <h4>This course includes:</h4>
                  <ul>
                    <li>✓ Lifetime access</li>
                    <li>✓ Certificate of completion</li>
                    <li>✓ {course.lessons} video lessons</li>
                    <li>✓ Downloadable resources</li>
                    <li>✓ Mobile & desktop access</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="course-content-section">
          <div className="main-content">
            <section className="content-block">
              <h2>What You'll Learn</h2>
              <ul className="learning-points">
                <li>Master {course.category} fundamentals and best practices</li>
                <li>Build real-world projects from scratch</li>
                <li>Learn industry-standard tools and techniques</li>
                <li>Gain practical skills for immediate application</li>
                <li>Understand advanced concepts and methodologies</li>
                <li>Prepare for professional certification</li>
              </ul>
            </section>

            <section className="content-block">
              <h2>Course Content</h2>
              <div className="curriculum">
                <div className="module">
                  <h3>Module 1: Introduction</h3>
                  <ul>
                    <li>📹 Course Overview (5 min)</li>
                    <li>📹 Getting Started (10 min)</li>
                    <li>📹 Setting Up Your Environment (15 min)</li>
                  </ul>
                </div>
                <div className="module">
                  <h3>Module 2: Core Concepts</h3>
                  <ul>
                    <li>📹 Fundamentals Part 1 (20 min)</li>
                    <li>📹 Fundamentals Part 2 (25 min)</li>
                    <li>📹 Hands-on Practice (30 min)</li>
                  </ul>
                </div>
                <div className="module">
                  <h3>Module 3: Advanced Topics</h3>
                  <ul>
                    <li>📹 Advanced Techniques (35 min)</li>
                    <li>📹 Best Practices (20 min)</li>
                    <li>📹 Real-world Applications (40 min)</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="content-block">
              <h2>Requirements</h2>
              <ul className="requirements">
                <li>Basic computer skills</li>
                <li>Passion for learning</li>
                <li>No prior experience required</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;

*/

import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { coursesData } from '../data/coursesData';
import './CourseDetail.css';

function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = coursesData.find(c => c.id === parseInt(id));

  const handleEnrollClick = () => {
    navigate(`/payment/${id}`);
  };

  if (!course) {
    return (
      <div className="course-not-found">
        <h2>Course Not Found</h2>
        <Link to="/courses" className="back-btn">Back to Courses</Link>
      </div>
    );
  }

  return (
    <div className="course-detail">
      <div className="course-detail-header">
        <div className="container">
          <Link to="/courses" className="back-link">← Back to Courses</Link>
          <div className="header-content">
            <div className="header-info">
              <span className="course-category">{course.category}</span>
              <h1>{course.title}</h1>
              <p className="course-description">{course.description}</p>
              <div className="course-meta">
                <span>⭐ {course.rating} Rating</span>
                <span>👥 {course.students} Students</span>
                <span>⏱️ {course.duration}</span>
                <span>📚 {course.lessons} Lessons</span>
              </div>
              <div className="instructor-info">
                <span className="instructor-label">Instructor:</span>
                <span className="instructor-name">{course.instructor}</span>
              </div>
            </div>
            <div className="header-card">
              <img src={course.image} alt={course.title} />
              <div className="card-content">
                <h2 className="price">${course.price}</h2>
                <button className="enroll-btn" onClick={handleEnrollClick}>
                  Enroll Now
                </button>
                {/* <button className="cart-btn">Add to Cart</button> */}
                <div className="includes">
                  <h4>This course includes:</h4>
                  <ul>
                    <li>✓ Lifetime access</li>
                    <li>✓ Certificate of completion</li>
                    <li>✓ {course.lessons} video lessons</li>
                    <li>✓ Downloadable resources</li>
                    <li>✓ Mobile & desktop access</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="course-content-section">
          <div className="main-content">
            <section className="content-block">
              <h2>What You'll Learn</h2>
              <ul className="learning-points">
                <li>Master {course.category} fundamentals and best practices</li>
                <li>Build real-world projects from scratch</li>
                <li>Learn industry-standard tools and techniques</li>
                <li>Gain practical skills for immediate application</li>
                <li>Understand advanced concepts and methodologies</li>
                <li>Prepare for professional certification</li>
              </ul>
            </section>

            <section className="content-block">
              <h2>Course Content</h2>
              <div className="curriculum">
                <div className="module">
                  <h3>Module 1: Introduction</h3>
                  <ul>
                    <li>📹 Course Overview (5 min)</li>
                    <li>📹 Getting Started (10 min)</li>
                    <li>📹 Setting Up Your Environment (15 min)</li>
                  </ul>
                </div>
                <div className="module">
                  <h3>Module 2: Core Concepts</h3>
                  <ul>
                    <li>📹 Fundamentals Part 1 (20 min)</li>
                    <li>📹 Fundamentals Part 2 (25 min)</li>
                    <li>📹 Hands-on Practice (30 min)</li>
                  </ul>
                </div>
                <div className="module">
                  <h3>Module 3: Advanced Topics</h3>
                  <ul>
                    <li>📹 Advanced Techniques (35 min)</li>
                    <li>📹 Best Practices (20 min)</li>
                    <li>📹 Real-world Applications (40 min)</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="content-block">
              <h2>Requirements</h2>
              <ul className="requirements">
                <li>Basic computer skills</li>
                <li>Passion for learning</li>
                <li>No prior experience required</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;