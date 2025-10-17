import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <div className="about-header">
        <div className="container">
          <h1>About EduLearn</h1>
          <p>Empowering learners worldwide through quality education</p>
        </div>
      </div>

      <div className="container">
        <section className="about-section">
          <div className="about-content">
            <h2>Our Mission</h2>
            <p>
              At EduLearn, we believe that education is the key to unlocking human potential. 
              Our mission is to make high-quality education accessible to everyone, anywhere, 
              at any time. We partner with the world's best instructors to bring you courses 
              that help you achieve your personal and professional goals.
            </p>
          </div>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600" alt="Students learning" />
          </div>
        </section>

        <section className="about-section reverse">
          <div className="about-content">
            <h2>Our Vision</h2>
            <p>
              We envision a world where anyone can transform their life through learning. 
              By providing a platform that connects learners with expert instructors, we're 
              breaking down barriers to education and creating opportunities for millions of 
              people around the globe to build the skills they need to succeed.
            </p>
          </div>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600" alt="Online learning" />
          </div>
        </section>

        <section className="stats-section">
          <h2>Our Impact</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>10,000+</h3>
              <p>Active Students</p>
            </div>
            <div className="stat-card">
              <h3>500+</h3>
              <p>Expert Courses</p>
            </div>
            <div className="stat-card">
              <h3>100+</h3>
              <p>Industry Professionals</p>
            </div>
            <div className="stat-card">
              <h3>95%</h3>
              <p>Student Satisfaction</p>
            </div>
          </div>
        </section>
        <section className="values-section">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Excellence</h3>
              <p>We strive for excellence in everything we do, from course content to student support.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Accessibility</h3>
              <p>Education should be accessible to everyone, regardless of location or background.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💡</div>
              <h3>Innovation</h3>
              <p>We continuously innovate to provide the best learning experience possible.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌟</div>
              <h3>Community</h3>
              <p>We foster a supportive community where learners can grow together.</p>
            </div>
          </div>
        </section>

        <section className="team-section">
          <h2>Meet Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-image">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300" alt="Team member" />
              </div>
              <h3>Rambir Sharma</h3>
              <p className="member-role">CEO & Founder</p>
              <p className="member-bio">Passionate about making education accessible to all.</p>
            </div>
            <div className="team-member">
              <div className="member-image">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300" alt="Team member" />
              </div>
              <h3>Gori Singh</h3>
              <p className="member-role">Head of Education</p>
              <p className="member-bio">15+ years of experience in educational technology.</p>
            </div>
            <div className="team-member">
              <div className="member-image">
                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300" alt="Team member" />
              </div>
              <h3>Manish Kumar</h3>
              <p className="member-role">CTO</p>
              <p className="member-bio">Building cutting-edge learning platforms.</p>
            </div>
            <div className="team-member">
              <div className="member-image">
                <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300" alt="Team member" />
              </div>
              <h3>Sunita Verma</h3>
              <p className="member-role">Head of Student Success</p>
              <p className="member-bio">Dedicated to ensuring every student achieves their goals.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;