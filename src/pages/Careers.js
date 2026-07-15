import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Careers.css';

function Careers() {
  const navigate = useNavigate();
  const [selectedJob, setSelectedJob] = useState(null);
  const [isApplying, setIsApplying] = useState(false);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantCoverLetter, setApplicantCoverLetter] = useState('');

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
      easing: 'ease-in-out'
    });
  }, []);

  const handleNotify = () => {
    const emailInput = document.querySelector('.notify-input');
    if (emailInput && emailInput.value.trim() !== '') {
      alert(`Thank you! We'll notify you at ${emailInput.value} when more positions open.`);
      emailInput.value = '';
    } else {
      alert('Please enter your email address.');
    }
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      setApplicationSubmitted(true);
    }, 1500);
  };

  const handleContactClick = () => {
    navigate('/contact');
  };

  const jobsList = [
    {
      id: 1,
      title: 'Senior Cloud Solutions Architect',
      type: 'Full-time',
      location: 'Remote (US/Canada)',
      description: 'We are seeking an experienced Cloud Architect to lead enterprise migration strategies. You will design scalable, highly-available, and cost-effective multi-cloud solutions using AWS, Azure, or GCP.',
      date: 'Posted 2 days ago'
    },
    {
      id: 2,
      title: 'Full-Stack React Engineer',
      type: 'Full-time',
      location: 'Hybrid (Silicon Valley, CA)',
      description: 'Join our product team to build modern, performant web applications. You will work closely with designers and product managers using React, Node.js, and cloud-native frameworks.',
      date: 'Posted 5 days ago'
    },
    {
      id: 3,
      title: 'Senior HR & Talent Consultant',
      type: 'Contract',
      location: 'Remote (US)',
      description: 'Looking for a seasoned HR consultant to help clients optimize their talent strategies, implement cloud-based HRMS tools, and manage complex organizational changes.',
      date: 'Posted 1 week ago'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Careers - CloudMosaic</title>
        <meta name="description" content="Search active positions and explore careers in cloud engineering, full-stack development, and executive HR consulting." />
      </Helmet>
      <Header />
      
      <section className="page-header">
        <div className="container">
          <h1 data-aos="fade-up">Join Our Team</h1>
          <p data-aos="fade-up" data-aos-delay="100">Build your career at CloudMosaic</p>
        </div>
      </section>

      <section className="why-join">
        <div className="container">
          <h2 className="section-title text-center" data-aos="fade-up">Why Work With Us?</h2>
          <div className="benefits-grid">
            <div className="benefit-card" data-aos="zoom-in">
              <i className="fas fa-rocket"></i>
              <h3>Innovation First</h3>
              <p>Work with cutting-edge cloud and AI technologies</p>
            </div>
            <div className="benefit-card" data-aos="zoom-in" data-aos-delay="100">
              <i className="fas fa-chart-line"></i>
              <h3>Growth Opportunities</h3>
              <p>Continuous learning and career advancement</p>
            </div>
            <div className="benefit-card" data-aos="zoom-in" data-aos-delay="200">
              <i className="fas fa-home"></i>
              <h3>Remote First</h3>
              <p>Work from anywhere with flexible hours</p>
            </div>
            <div className="benefit-card" data-aos="zoom-in" data-aos-delay="300">
              <i className="fas fa-heart"></i>
              <h3>Great Benefits</h3>
              <p>Competitive salary, health, and wellness perks</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== OPEN POSITIONS - COMING SOON ===== */}
      <section className="open-positions">
        <div className="container">
          <div className="coming-soon-wrapper" data-aos="fade-up">
            <h2 className="section-title text-center">
              <i className="fas fa-clock" style={{ marginRight: '12px' }}></i>
              Open Positions Coming Soon
            </h2>
            
            <p className="coming-soon-description">
              We're always looking for talented individuals to join our team. Check back soon for exciting career opportunities!
            </p>
            
            <div className="notify-section">
              <p className="notify-label">Want to be notified when positions open?</p>
              
              <div className="notify-form">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="notify-input"
                />
                <button className="btn-notify" onClick={handleNotify}>
                  Notify Me 👇
                </button>
              </div>
            </div>
            
            <div className="resume-section">
              <p className="resume-text">In the meantime, send us your resume anyway.</p>
              <button className="btn-contact" onClick={handleContactClick}>Contact Us</button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Application Modal */}
      {selectedJob && (
        <div className="schedule-modal" style={{ display: 'flex', zIndex: 1000 }}>
          <div className="schedule-modal-content" style={{ maxWidth: '500px' }}>
            <button className="schedule-modal-close" onClick={() => { setSelectedJob(null); setApplicationSubmitted(false); }}>
              <i className="fas fa-times"></i>
            </button>
            {applicationSubmitted ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <i className="fas fa-check-circle" style={{ fontSize: '4rem', color: 'var(--success-color)', marginBottom: '1rem' }}></i>
                <h2>Application Submitted!</h2>
                <p style={{ color: 'var(--text-secondary)', margin: '1rem 0', lineHeight: '1.6' }}>
                  Thank you for applying for the <strong>{selectedJob.title}</strong> role at CloudMosaic. Our team will review your profile and get back to you shortly.
                </p>
                <button className="btn-primary" onClick={() => setSelectedJob(null)} style={{ padding: '0.8rem 2rem' }}>
                  Close <i className="fas fa-times-circle"></i>
                </button>
              </div>
            ) : (
              <>
                <h2>Apply for Job</h2>
                <p style={{ color: 'var(--accent-color)', fontWeight: 'bold', margin: '0.5rem 0 1.5rem' }}>{selectedJob.title}</p>
                <form onSubmit={handleApplySubmit} className="schedule-form" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <div className="form-group" style={{ margin: '0' }}>
                    <input 
                      type="text" 
                      placeholder="Full Name *" 
                      required 
                      value={applicantName} 
                      onChange={e => setApplicantName(e.target.value)} 
                      style={{ width: '100%' }} 
                    />
                  </div>
                  <div className="form-group" style={{ margin: '0' }}>
                    <input 
                      type="email" 
                      placeholder="Email Address *" 
                      required 
                      value={applicantEmail} 
                      onChange={e => setApplicantEmail(e.target.value)} 
                      style={{ width: '100%' }} 
                    />
                  </div>
                  <div className="form-group" style={{ margin: '0' }}>
                    <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block', textAlign: 'left' }}>Upload Resume (.pdf, .doc, .docx) *</label>
                    <input 
                      type="file" 
                      accept=".pdf,.doc,.docx" 
                      required 
                      style={{ width: '100%', padding: '0.5rem', background: 'var(--input-bg)', color: 'var(--input-text)', border: '2px solid var(--input-border)', borderRadius: '10px' }} 
                    />
                  </div>
                  <div className="form-group" style={{ margin: '0' }}>
                    <textarea 
                      placeholder="Cover Letter / Introduce Yourself (Optional)" 
                      rows="3" 
                      value={applicantCoverLetter} 
                      onChange={e => setApplicantCoverLetter(e.target.value)} 
                      style={{ width: '100%' }} 
                    />
                  </div>
                  <button type="submit" className="btn-schedule" disabled={isApplying} style={{ width: '100%', border: 'none', cursor: 'pointer' }}>
                    {isApplying ? (
                      <><i className="fas fa-spinner fa-pulse"></i> Submitting...</>
                    ) : (
                      <>Submit Application <i className="fas fa-paper-plane"></i></>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default Careers;