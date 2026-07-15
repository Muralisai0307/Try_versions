import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Contact.css';

function Contact() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
      easing: 'ease-in-out'
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    e.target.reset();
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - CloudMosaic</title>
        <meta name="description" content="Reach out to our cloud support team or schedule a consultation with an integration specialist." />
      </Helmet>
      <Header />
      
      <section className="page-header">
        <div className="container">
          <h1 data-aos="fade-up">Contact Us</h1>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-info" data-aos="fade-right">
              <h2 className="section-title">Get In Touch</h2>
              <p className="contact-lead">Have a question or need a consultation? Reach out to us anytime.</p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <i className="fas fa-phone-alt"></i>
                  <div>
                    <h4>Call Us</h4>
                    <p>+1 (720) 221-7062</p>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <h4>Email Us</h4>
                    <p>hr@cloudmosaic.ai</p>
                    <p>support@cloudmosaic.ai</p>
                  </div>
                </div>
              </div>

              <div className="business-hours">
                <h4>Business Hours</h4>
                <p><i className="far fa-clock"></i> Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p><i className="far fa-clock"></i> Saturday: 10:00 AM - 2:00 PM</p>
                <p><i className="far fa-clock"></i> Sunday: Closed (Emergency support available)</p>
              </div>
              
              {/* ===== TRUST BADGES AS TEXT ===== */}
              <div className="trust-badges">
                <span className="trust-badge">🔒 SSL Secure</span>
                <span className="trust-badge">✅ GDPR Compliant</span>
                <span className="trust-badge">📜 ISO Certified</span>
              </div>
            </div>

            <form className="contact-form" data-aos="fade-left" data-aos-delay="200" onSubmit={handleSubmit}>
              <h3>Send us a Message</h3>
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
                <i className="fas fa-user"></i>
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" required />
                <i className="fas fa-envelope"></i>
              </div>
              <div className="form-group">
                <select required>
                  <option value="">Select Service Interest</option>
                  <option value="cloud">Cloud Services</option>
                  <option value="hr">HR Consulting</option>
                  <option value="web">Web Development</option>
                  <option value="security">Security</option>
                  <option value="products">Products</option>
                  <option value="careers">Careers</option>
                  <option value="other">Other</option>
                </select>
                <i className="fas fa-tag"></i>
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message" rows="5" required></textarea>
                <i className="fas fa-comment"></i>
              </div>
              <button type="submit" className="submit-btn">Send Message <i className="fas fa-paper-plane"></i></button>
            </form>
          </div>
        </div>
      </section>

      {/* MAP SECTION (placeholder) */}
      <section className="map-section" style={{ paddingBottom: '80px' }}>
        <div className="container">
          <div className="map-placeholder"
            style={{
              height: '400px',
              background: 'var(--glass-bg)',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--glass-border)',
              boxShadow: 'var(--card-shadow)',
              backdropFilter: 'blur(10px)'
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <i className="fas fa-map-marked-alt"
                style={{ fontSize: '3rem', color: 'var(--accent-color)', marginBottom: '1rem' }}></i>
              <h3>Visit Our Headquarters</h3>
              <p style={{ color: 'var(--text-secondary)', margin: '0.5rem 0' }}>123 Innovation Drive, Silicon Valley, CA 94025</p>
              <p style={{ color: 'var(--text-secondary)' }}><i className="fas fa-phone"></i> +1 (720) 221-7062</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contact;