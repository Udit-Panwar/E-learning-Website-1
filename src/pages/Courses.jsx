/*
import React, { useState } from 'react';
import CourseCard from '../components/CourseCard';
import { coursesData } from '../data/coursesData';
import './Courses.css';

function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const categories = ['All', 'Web Development', 'Data Science', 'Design', 'Marketing'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = coursesData.filter(course => {
    const categoryMatch = selectedCategory === 'All' || course.category === selectedCategory;
    const levelMatch = selectedLevel === 'All' || course.level === selectedLevel;
    return categoryMatch && levelMatch;
  });

  return (
    <div className="courses-page">
      <div className="courses-header">
        <h1>Explore Our Courses</h1>
        <p>Discover the perfect course to advance your career</p>
      </div>

      <div className="container">
        <div className="filters-section">
          <div className="filter-group">
            <label>Category:</label>
            <div className="filter-buttons">
              {categories.map(category => (
                <button
                  key={category}
                  className={selectedCategory === category ? 'filter-btn active' : 'filter-btn'}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>Level:</label>
            <div className="filter-buttons">
              {levels.map(level => (
                <button
                  key={level}
                  className={selectedLevel === level ? 'filter-btn active' : 'filter-btn'}
                  onClick={() => setSelectedLevel(level)}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="courses-count">
          <p>Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}</p>
        </div>

        <div className="courses-grid">
          {filteredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="no-courses">
            <h3>No courses found</h3>
            <p>Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Courses;

*/


import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { coursesData } from '../data/coursesData';
import './Courses.css';

function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const categories = ['All', 'Web Development', 'Data Science', 'Design', 'Marketing'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = coursesData.filter(course => {
    const categoryMatch = selectedCategory === 'All' || course.category === selectedCategory;
    const levelMatch = selectedLevel === 'All' || course.level === selectedLevel;
    return categoryMatch && levelMatch;
  });

  return (
    <div className="courses-page">
      <div className="courses-header">
        <div className="container">
          <h1>Explore Our Courses</h1>
          <p>Discover the perfect course to advance your career</p>
        </div>
      </div>

      <div className="container filters-section">
        {/* Category Buttons */}
        <div className="filter-group">
          <label>Category:</label>
          <div className="filter-buttons">
            {categories.map(category => (
              <button
                key={category}
                className={selectedCategory === category ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Level Buttons */}
        <div className="filter-group">
          <label>Level:</label>
          <div className="filter-buttons">
            {levels.map(level => (
              <button
                key={level}
                className={selectedLevel === level ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setSelectedLevel(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container courses-count">
        <p>Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="container">
        {filteredCourses.length > 0 ? (
          <div className="courses-grid">
            {filteredCourses.map(course => (
              <div key={course.id} className="course-card">
                {/* Clickable Image */}
                <Link to={`/course/${course.id}`} className="course-image-link">
                  <img src={course.image} alt={course.title} className="course-image" />
                </Link>

                <div className="course-content">
                  {/* Clickable Title */}
                  <Link to={`/course/${course.id}`} className="course-title-link">
                    <h3 className="course-title">{course.title}</h3>
                  </Link>

                  <p className="course-description">{course.description}</p>

                  <div className="course-info">
                    <div className="instructor">
                      <strong>Instructor:</strong> {course.instructor}
                    </div>
                    <div className="duration">
                      <strong>Duration:</strong> {course.duration}
                    </div>
                    <div className="level">
                      <strong>Level:</strong> {course.level}
                    </div>
                  </div>

                  <div className="course-stats">
                    <span className="rating">⭐ {course.rating}</span>
                    <span className="students">👥 {course.students} students</span>
                  </div>

                  <div className="course-footer">
                    <span className="price">${course.price}</span>
                    <Link to={`/course/${course.id}`}>
                      <button className="enroll-btn">Enroll Now</button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-courses">
            <h3>No courses found</h3>
            <p>Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Courses;
