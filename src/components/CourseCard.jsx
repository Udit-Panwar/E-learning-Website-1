import React from 'react';
import './CourseCard.css';

function CourseCard({ course }) {
  return (
    <div className="course-card">
      {/* Course Image */}
      <div className="course-card-image">
        <img src={course.image} alt={course.title} />
      </div>

      {/* Course Info */}
      <div className="course-card-body">
        <h3 className="course-card-title">{course.title}</h3>
        <p className="course-card-description">{course.description}</p>

        <div className="course-card-meta">
          <p><strong>Instructor:</strong> {course.instructor}</p>
          <p><strong>Duration:</strong> {course.duration}</p>
          <p><strong>Level:</strong> {course.level}</p>
        </div>

        <div className="course-card-stats">
          <span>⭐ {course.rating}</span>
          <span>👨‍🎓 {course.students.toLocaleString()} students</span>
        </div>

        <div className="course-card-footer">
          <p className="course-price">${course.price}</p>
          <button className="btn-enroll">Enroll Now</button>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
