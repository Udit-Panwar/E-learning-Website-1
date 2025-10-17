import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { coursesData } from '../data/coursesData';

function Payment() {
  const { id } = useParams();
  const [processing, setProcessing] = useState(false);
  const course = coursesData.find(c => c.id === parseInt(id));

  const handlePaymentClick = () => {
    setProcessing(true);
    
    setTimeout(() => {
      setProcessing(false);
      alert('Payment Successful! You are now enrolled in the course.');
    }, 2000);
  };

  if (!course) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Course Not Found</h2>
        <Link to="/courses" style={{ color: '#007bff' }}>Back to Courses</Link>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa', padding: '48px 16px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', padding: '32px' }}>
        
        {/* Back Button */}
        <Link to={`/course/${id}`} style={{ color: '#007bff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
          <span>←</span> Back to Course
        </Link>

        {/* Header */}
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#212529', marginBottom: '8px' }}>Payment</h1>
        <p style={{ color: '#6c757d', marginBottom: '32px' }}>Review your course details and proceed to payment</p>

        {/* Course Details */}
        <div style={{ backgroundColor: '#f8f9fa', borderRadius: '8px', padding: '24px', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#212529', marginBottom: '16px' }}>Course Details</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#6c757d' }}>Course Name:</span>
              <span style={{ fontWeight: '500', color: '#212529' }}>{course.title}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#6c757d' }}>Instructor:</span>
              <span style={{ fontWeight: '500', color: '#212529' }}>{course.instructor}</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#6c757d' }}>Duration:</span>
              <span style={{ fontWeight: '500', color: '#212529' }}>{course.duration}</span>
            </div>
            
            <div style={{ borderTop: '1px solid #dee2e6', paddingTop: '12px', marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '18px', fontWeight: '600', color: '#212529' }}>Total Amount:</span>
              <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#007bff' }}>${course.price}</span>
            </div>
          </div>
        </div>

        {/* What's Included */}
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ fontWeight: '600', color: '#212529', marginBottom: '12px' }}>What's Included:</h3>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#495057' }}>
              <span style={{ color: '#28a745', fontSize: '18px' }}>✓</span> Lifetime access
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#495057' }}>
              <span style={{ color: '#28a745', fontSize: '18px' }}>✓</span> Certificate of completion
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#495057' }}>
              <span style={{ color: '#28a745', fontSize: '18px' }}>✓</span> Downloadable resources
            </li>
          </ul>
        </div>

        {/* Payment Button */}
        <button
          onClick={handlePaymentClick}
          disabled={processing}
          style={{
            width: '100%',
            padding: '16px',
            borderRadius: '8px',
            fontWeight: '600',
            color: 'white',
            fontSize: '18px',
            border: 'none',
            cursor: processing ? 'not-allowed' : 'pointer',
            backgroundColor: processing ? '#6c757d' : '#007bff',
            transition: 'background-color 0.3s'
          }}
          onMouseEnter={(e) => {
            if (!processing) e.target.style.backgroundColor = '#0056b3';
          }}
          onMouseLeave={(e) => {
            if (!processing) e.target.style.backgroundColor = '#007bff';
          }}
        >
          {processing ? 'Processing Payment...' : 'Click Here for Payment'}
        </button>

        <p style={{ textAlign: 'center', fontSize: '14px', color: '#6c757d', marginTop: '16px' }}>
          🔒 Secure payment processing
        </p>
      </div>
    </div>
  );
}

export default Payment;