import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Home.css';

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
      easing: 'ease-in-out'
    });
  }, []);

  useEffect(() => {
    const initParticles = () => {
      if (window.particlesJS && document.getElementById('particles')) {
        window.particlesJS('particles', {
          particles: {
            number: { value: 100, density: { enable: true, value_area: 800 } },
            color: { value: '#ffffff' },
            shape: { type: 'circle' },
            opacity: { value: 0.5, random: true },
            size: { value: 3, random: true },
            line_linked: { enable: true, distance: 150, color: '#ffffff', opacity: 0.2, width: 1 },
            move: { enable: true, speed: 2, direction: 'none', random: true }
          },
          interactivity: {
            events: {
              onhover: { enable: true, mode: 'grab' },
              onclick: { enable: true, mode: 'push' }
            }
          },
          retina_detect: true
        });
      }
    };

    if (window.particlesJS) {
      initParticles();
    } else {
      const interval = setInterval(() => {
        if (window.particlesJS) {
          initParticles();
          clearInterval(interval);
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, []);

  // Recommender State
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({ q1: '', q2: '', q3: '', q4: '', q5: '' });
  const [recommendations, setRecommendations] = useState([]);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [emailNotification, setEmailNotification] = useState('');

  // ROI Calculator State
  const [cloudSpend, setCloudSpend] = useState(25000);
  const [employees, setEmployees] = useState(100);
  const [itCost, setItCost] = useState(15000);
  const [services, setServices] = useState(5);
  const [showRoiEmailModal, setShowRoiEmailModal] = useState(false);
  const [roiEmailInput, setRoiEmailInput] = useState('');
  const [roiNotification, setRoiNotification] = useState('');

  // Helper formatting function
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  // Recommender recommendation generator
  const generateRecommendations = (quizAnswers) => {
    const recs = [];
    const challenge = quizAnswers.q1;
    const companySize = quizAnswers.q2;
    const timeline = quizAnswers.q3;
    const support = quizAnswers.q5;

    if (challenge === 'cloud') {
      recs.push({
        title: '☁️ Cloud Migration Package',
        description: 'Complete cloud migration solution with 24/7 monitoring',
        features: [
          'AWS/Azure/GCP certified experts',
          'Zero downtime migration',
          '40% average cost reduction',
          'Security compliance included'
        ],
        cta: 'Get Cloud Quote',
        badge: '🔥 Top Pick'
      });

      if (companySize === 'enterprise' || companySize === 'medium') {
        recs.push({
          title: '🏢 Enterprise Cloud Suite',
          description: 'Scalable cloud infrastructure for large organizations',
          features: [
            'Multi-cloud management',
            'Auto-scaling capabilities',
            'Disaster recovery',
            'Dedicated account manager'
          ],
          cta: 'Explore Enterprise',
          badge: '⭐ Recommended'
        });
      } else {
        recs.push({
          title: '🚀 Startup Cloud Boost',
          description: 'Affordable cloud solutions for growing businesses',
          features: [
            'Pay-as-you-go pricing',
            'Quick deployment',
            'Basic monitoring',
            'Email support'
          ],
          cta: 'Start Free Trial',
          badge: '💰 Budget Friendly'
        });
      }
    } else if (challenge === 'security') {
      recs.push({
        title: '🔒 Security & Compliance Suite',
        description: 'Enterprise-grade security with compliance automation',
        features: [
          'Security audits & assessments',
          'GDPR/HIPAA/SOC2 compliance',
          'Penetration testing',
          '24/7 threat monitoring'
        ],
        cta: 'Secure Your Business',
        badge: '🛡️ Top Rated'
      });

      if (support === 'yes') {
        recs.push({
          title: '🔄 Managed Security Services',
          description: 'Ongoing security management and incident response',
          features: [
            '24/7 security operations center',
            'Real-time threat detection',
            'Incident response team',
            'Monthly security reports'
          ],
          cta: 'Get Protected',
          badge: '🔔 24/7 Support'
        });
      }
    } else if (challenge === 'hr') {
      recs.push({
        title: '👥 HR Consulting Package',
        description: 'End-to-end HR solutions for modern businesses',
        features: [
          'Talent acquisition & headhunting',
          'HRMS implementation',
          'Performance management',
          'Employee engagement programs'
        ],
        cta: 'Transform HR',
        badge: '📊 Popular'
      });
    } else if (challenge === 'web') {
      recs.push({
        title: '💻 Web Development Services',
        description: 'Custom web applications with modern tech stack',
        features: [
          'React/Node.js/Python development',
          'Cloud-native architecture',
          'Progressive Web Apps (PWA)',
          'API integration'
        ],
        cta: 'Start Project',
        badge: '✨ Trending'
      });
    } else if (challenge === 'ai') {
      recs.push({
        title: '🤖 AI & Automation Platform',
        description: 'Intelligent automation for business processes',
        features: [
          'RPA implementation',
          'Predictive analytics',
          'Custom ML models',
          'Business intelligence'
        ],
        cta: 'Explore AI',
        badge: '⚡ Cutting Edge'
      });
    } else if (challenge === 'consulting') {
      recs.push({
        title: '📈 IT Consulting Services',
        description: 'Expert guidance for digital transformation',
        features: [
          'Digital strategy & roadmap',
          'Technology architecture review',
          'Vendor selection',
          'Digital transformation'
        ],
        cta: 'Get Advice',
        badge: '🎯 Strategic'
      });
    }

    if (recs.length < 3) {
      if (timeline === 'immediate') {
        recs.push({
          title: '⚡ Rapid Deployment Package',
          description: 'Fast-track implementation for urgent needs',
          features: [
            'Expedited setup (under 2 weeks)',
            'Priority support',
            'Quick start templates',
            'Training included'
          ],
          cta: 'Start Now',
          badge: '🚀 Express'
        });
      } else if (timeline === 'long') {
        recs.push({
          title: '🎯 Strategic Partnership',
          description: 'Long-term digital transformation roadmap',
          features: [
            'Multi-phase implementation',
            'Quarterly strategy reviews',
            'Custom development',
            'Dedicated team'
          ],
          cta: 'Plan Future',
          badge: '🤝 Partnership'
        });
      }
    }
    return recs;
  };

  const handleOptionClick = (questionKey, optionValue) => {
    setAnswers(prev => ({ ...prev, [questionKey]: optionValue }));
    setTimeout(() => {
      if (currentStep < 5) {
        setCurrentStep(prev => prev + 1);
      } else {
        const updatedAnswers = { ...answers, [questionKey]: optionValue };
        setRecommendations(generateRecommendations(updatedAnswers));
        setQuizStarted(false);
      }
    }, 300);
  };

  // ROI Calculator Calculations
  const currentTotal = cloudSpend + itCost;
  const savingsRate = 0.40;
  const serviceMultiplier = 1 + (services * 0.02);
  const sizeMultiplier = 1 + (Math.min(employees, 1000) / 1000) * 0.2;
  const effectiveSavingsRate = savingsRate * serviceMultiplier * sizeMultiplier;
  const newTotal = Math.round(currentTotal * (1 - Math.min(effectiveSavingsRate, 0.6)));
  const monthlySavings = currentTotal - newTotal;
  const annualSavings = monthlySavings * 12;
  const savingsPercentage = ((currentTotal - newTotal) / currentTotal * 100).toFixed(1);


  // Typing effect
  useEffect(() => {
    const phrases = [
      'Scalable cloud solutions for modern enterprises',
      'Secure, intelligent, and future-ready',
      'Transform your business with cloud innovation',
      'Expert HR consulting and talent acquisition',
      'AWS, Azure, and Google Cloud experts',
      'Innovative products inspired by brainzyx.com'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typedElement = document.querySelector('.typed-text');

    function typeEffect() {
      if (!typedElement) return;
      const currentPhrase = phrases[phraseIndex];
      
      if (isDeleting) {
        typedElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typedElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeEffect, 500);
      } else {
        setTimeout(typeEffect, isDeleting ? 50 : 100);
      }
    }

    typeEffect();
  }, []);

  return (
    <>
      <Helmet>
        <title>CloudMosaic | Enterprise Cloud & HR Solutions</title>
        <meta name="description" content="Transforming businesses through cloud innovation and digital transformation." />
      </Helmet>
      <Header />
      
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="particles" id="particles"></div>
        <div className="hero-content" data-aos="fade-up" data-aos-duration="1000">
          <h1 className="glitch-text" data-text="Transforming Businesses Through Cloud Innovation and Digital Transformation">
            Transforming Businesses Through Cloud Innovation and Digital Transformation
          </h1>
          <p className="typed-text"></p>
          <a href="/services" className="cta-button">
            Explore Our Services <i className="fas fa-arrow-right"></i>
          </a>
        </div>
        <div className="hero-scroll-indicator">
          <span>Scroll</span>
          <i className="fas fa-chevron-down"></i>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="about-preview">
        <div className="container">
          <h2 className="section-title" data-aos="fade-right">Trusted Partner</h2>
          <div className="about-content">
            <div className="about-text" data-aos="fade-right" data-aos-delay="200">
              <p className="lead-text">50+ years of combined experience in cloud migration, security, and human capital.</p>
              <p>CloudMosaic is a team of cloud, ERP, and HR experts dedicated to delivering innovative IT and human resource solutions.</p>
              <a href="/about" className="btn-outline" style={{ marginTop: '2rem' }}>
                Learn More About Us <i className="fas fa-arrow-right"></i>
              </a>
            </div>
            <div className="about-mission" data-aos="fade-left" data-aos-delay="300">
              <div className="mission-card floating-element">
                <i className="fas fa-bullseye"></i>
                <h3>Our Mission</h3>
                <p>Empower businesses with innovative IT and HR solutions that maximize ROI and drive digital transformation.</p>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* SERVICES PREVIEW */}
      <section className="services-preview">
        <div className="container">
          <h2 className="section-title" data-aos="fade-up">Core Services</h2>
          <div className="service-grid-mini">
            <div className="service-mini-card" data-aos="flip-left" data-aos-delay="200">
              <i className="fas fa-cloud-upload-alt"></i>
              <h3>Cloud Migration</h3>
            </div>
            <div className="service-mini-card" data-aos="flip-left" data-aos-delay="300">
              <i className="fas fa-shield-alt"></i>
              <h3>Security & Compliance</h3>
            </div>
            <div className="service-mini-card" data-aos="flip-left" data-aos-delay="400">
              <i className="fas fa-users-cog"></i>
              <h3>HR Consulting</h3>
            </div>
            <div className="service-mini-card" data-aos="flip-left" data-aos-delay="500">
              <i className="fas fa-robot"></i>
              <h3>AI & Automation</h3>
            </div>
          </div>
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <a href="/services" className="btn-primary">
              View All Services <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </section>

      {/* ERP RESELLER SECTION */}
      <section className="erp-reseller-section">
        <div className="container">
          <div className="erp-header" data-aos="fade-up">
            <span className="erp-badge">Authorized Reseller</span>
            <h2 className="section-title">Enterprise ERP Solutions</h2>
            <p className="erp-subtitle">We're proud to be an authorized reseller for leading ERP platforms</p>
          </div>
          
          <div className="erp-logos-grid" data-aos="fade-up" data-aos-delay="100" style={{ display: 'flex', justifyContent: 'center' }}>
            <a href="https://www.goldenflitch.com/projects/erpforce" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', display: 'block' }}>
              <div className="erp-logo-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '260px', height: '160px', padding: '0', overflow: 'hidden' }}>
                <img src="https://cloudmosaic.ai/Images/Force-ERP.jpeg" alt="Force ERP Logo" style={{ width: '100%', height: '100%', maxWidth: '100%', objectFit: 'cover', margin: '0' }} />
              </div>
            </a>
          </div>
          
          <div className="erp-features" data-aos="fade-up" data-aos-delay="200">
            <div className="erp-feature">
              <i className="fas fa-check-circle"></i>
              <span>Certified implementation experts</span>
            </div>
            <div className="erp-feature">
              <i className="fas fa-check-circle"></i>
              <span>Custom configuration & integration</span>
            </div>
            <div className="erp-feature">
              <i className="fas fa-check-circle"></i>
              <span>Ongoing support & training</span>
            </div>
            <div className="erp-feature">
              <i className="fas fa-check-circle"></i>
              <span>Competitive pricing through direct partnerships</span>
            </div>
          </div>
          
          <div className="erp-cta" data-aos="fade-up" data-aos-delay="300">
            <p>Compare top ERP solutions side-by-side and see why <strong>Force ERP</strong> is the future.</p>
            <div className="erp-cta-buttons">
              <a href="/erp-comparison" className="btn-primary">
                <i className="fas fa-external-link-alt"></i> Compare ERP Systems
              </a>
              <a href="/contact" className="btn-outline">
                Talk to an ERP Expert <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section className="products-preview">
        <div className="container">
          <h2 className="section-title" data-aos="fade-up">Featured Products</h2>
          <div className="products-grid-mini">
            <div className="product-mini-card" data-aos="flip-left" data-aos-delay="200">
              <div className="product-mini-badge">New</div>
              <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80" alt="Core AI" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }} />
              <h3>Core AI</h3>
              <p>AI-powered business intelligence</p>
              <a href="/products" className="btn-mini">Learn More <i className="fas fa-arrow-right"></i></a>
            </div>
            <div className="product-mini-card" data-aos="flip-left" data-aos-delay="300">
              <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80" alt="Cloud Manager" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }} />
              <h3>Cloud Manager</h3>
              <p>Multi-cloud management platform</p>
              <a href="/products" className="btn-mini">Learn More <i className="fas fa-arrow-right"></i></a>
            </div>
            <div className="product-mini-card" data-aos="flip-left" data-aos-delay="400">
              <div className="product-mini-badge product-mini-badge-popular">Popular</div>
              <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80" alt="HR Suite" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }} />
              <h3>HR Suite</h3>
              <p>Complete HR management system</p>
              <a href="/products" className="btn-mini">Learn More <i className="fas fa-arrow-right"></i></a>
            </div>
            <div className="product-mini-card" data-aos="flip-left" data-aos-delay="500">
              <img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200&q=80" alt="Security Suite" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }} />
              <h3>Security Suite</h3>
              <p>Enterprise cybersecurity platform</p>
              <a href="/products" className="btn-mini">Learn More <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <a href="/products" className="btn-primary">
              View All Products <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </section>

      {/* SMART RECOMMENDER */}
      <section className="recommender-section">
        <div className="container">
          <div className="recommender-header" data-aos="fade-up">
            <span className="recommender-badge">🔥 SMART TOOL</span>
            <h2 className="section-title">Find Your Perfect Solution</h2>
            <p className="recommender-subtitle">Answer 5 quick questions and we'll recommend the best service for your business</p>
          </div>

          <div className="recommender-container" data-aos="fade-up" data-aos-delay="100">
            {!quizStarted && recommendations.length === 0 && (
              <div className="recommender-start" id="recommenderStart">
                <div className="start-illustration">
                  <i className="fas fa-lightbulb"></i>
                  <i className="fas fa-robot"></i>
                  <i className="fas fa-cloud"></i>
                </div>
                <h3>Not sure which service you need?</h3>
                <p>Take our 2-minute quiz and get personalized recommendations based on your business needs.</p>
                <button className="btn-start" id="startRecommenderBtn" onClick={() => { setQuizStarted(true); setCurrentStep(1); setAnswers({ q1: '', q2: '', q3: '', q4: '', q5: '' }); }}>
                  <i className="fas fa-play"></i> Start Quiz
                </button>
              </div>
            )}

            {quizStarted && (
              <div className="quiz-container" id="quizContainer" style={{ display: 'block' }}>
                {/* Progress Bar */}
                <div className="quiz-progress">
                  <div className="progress-bar" id="progressBar" style={{ width: `${(currentStep / 5) * 100}%` }}></div>
                  <div className="progress-steps">
                    {[1, 2, 3, 4, 5].map((step) => (
                      <span key={step} className={`step ${step <= currentStep ? 'active' : ''}`}>{step}</span>
                    ))}
                  </div>
                </div>

                {/* Questions */}
                <div className="questions-container" id="questionsContainer">
                  {currentStep === 1 && (
                    <div className="question-card active">
                      <h3>What's your primary business challenge?</h3>
                      <div className="options-grid">
                        {[
                          { val: 'cloud', icon: 'fa-cloud-upload-alt', label: 'Cloud Migration', desc: 'Move infrastructure to cloud' },
                          { val: 'security', icon: 'fa-shield-alt', label: 'Security & Compliance', desc: 'Protect data and meet regulations' },
                          { val: 'hr', icon: 'fa-users-cog', label: 'HR Management', desc: 'Hire and retain talent' },
                          { val: 'web', icon: 'fa-code', label: 'Web Development', desc: 'Build modern applications' },
                          { val: 'ai', icon: 'fa-robot', label: 'AI & Automation', desc: 'Automate business processes' },
                          { val: 'consulting', icon: 'fa-chart-line', label: 'IT Consulting', desc: 'Strategic technology advice' }
                        ].map((opt) => (
                          <div key={opt.val} className={`option-card ${answers.q1 === opt.val ? 'selected' : ''}`} onClick={() => handleOptionClick('q1', opt.val)}>
                            <i className={`fas ${opt.icon}`}></i>
                            <h4>{opt.label}</h4>
                            <p>{opt.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="question-card active">
                      <h3>What's your company size?</h3>
                      <div className="options-grid size-grid">
                        {[
                          { val: 'startup', icon: 'fa-seedling', label: 'Startup', desc: '1-10 employees' },
                          { val: 'small', icon: 'fa-building', label: 'Small Business', desc: '11-50 employees' },
                          { val: 'medium', icon: 'fa-city', label: 'Mid-Market', desc: '51-200 employees' },
                          { val: 'enterprise', icon: 'fa-globe', label: 'Enterprise', desc: '201+ employees' }
                        ].map((opt) => (
                          <div key={opt.val} className={`option-card ${answers.q2 === opt.val ? 'selected' : ''}`} onClick={() => handleOptionClick('q2', opt.val)}>
                            <i className={`fas ${opt.icon}`}></i>
                            <h4>{opt.label}</h4>
                            <p>{opt.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentStep === 3 && (
                    <div className="question-card active">
                      <h3>What's your timeline for implementation?</h3>
                      <div className="options-grid timeline-grid">
                        {[
                          { val: 'immediate', icon: 'fa-clock', label: 'Immediate', desc: 'Within 1 month' },
                          { val: 'short', icon: 'fa-calendar-week', label: 'Short-term', desc: '1-3 months' },
                          { val: 'medium', icon: 'fa-calendar-alt', label: 'Medium-term', desc: '3-6 months' },
                          { val: 'long', icon: 'fa-calendar-plus', label: 'Long-term', desc: '6+ months' }
                        ].map((opt) => (
                          <div key={opt.val} className={`option-card ${answers.q3 === opt.val ? 'selected' : ''}`} onClick={() => handleOptionClick('q3', opt.val)}>
                            <i className={`fas ${opt.icon}`}></i>
                            <h4>{opt.label}</h4>
                            <p>{opt.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentStep === 4 && (
                    <div className="question-card active">
                      <h3>What's your budget range?</h3>
                      <div className="options-grid budget-grid">
                        {[
                          { val: 'small', icon: 'fa-dollar-sign', label: 'Small', desc: '$5k - $20k' },
                          { val: 'medium', icon: 'fa-dollar-sign', label: 'Medium', desc: '$20k - $50k' },
                          { val: 'large', icon: 'fa-dollar-sign', label: 'Large', desc: '$50k - $100k' },
                          { val: 'enterprise', icon: 'fa-chart-line', label: 'Enterprise', desc: '$100k+' }
                        ].map((opt) => (
                          <div key={opt.val} className={`option-card ${answers.q4 === opt.val ? 'selected' : ''}`} onClick={() => handleOptionClick('q4', opt.val)}>
                            <i className={`fas ${opt.icon}`}></i>
                            <h4>{opt.label}</h4>
                            <p>{opt.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentStep === 5 && (
                    <div className="question-card active">
                      <h3>Do you need ongoing support?</h3>
                      <div className="options-grid support-grid">
                        {[
                          { val: 'yes', icon: 'fa-headset', label: 'Yes, 24/7 Support', desc: 'Managed services & monitoring' },
                          { val: 'sometimes', icon: 'fa-question-circle', label: 'Occasional Support', desc: 'As-needed basis' },
                          { val: 'no', icon: 'fa-tools', label: 'Self-managed', desc: 'Just implementation' }
                        ].map((opt) => (
                          <div key={opt.val} className={`option-card ${answers.q5 === opt.val ? 'selected' : ''}`} onClick={() => handleOptionClick('q5', opt.val)}>
                            <i className={`fas ${opt.icon}`}></i>
                            <h4>{opt.label}</h4>
                            <p>{opt.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Navigation Buttons */}
                <div className="quiz-navigation">
                  <button className="btn-prev" id="prevBtn" disabled={currentStep === 1} onClick={() => setCurrentStep(currentStep - 1)}>
                    <i className="fas fa-arrow-left"></i> Previous
                  </button>
                  <button className="btn-next" id="nextBtn" disabled={!answers[`q${currentStep}`]} onClick={() => {
                    if (currentStep < 5) {
                      setCurrentStep(currentStep + 1);
                    } else {
                      setRecommendations(generateRecommendations(answers));
                      setQuizStarted(false);
                    }
                  }}>
                    {currentStep === 5 ? (
                      <>See Results <i className="fas fa-check-circle"></i></>
                    ) : (
                      <>Next <i className="fas fa-arrow-right"></i></>
                    )}
                  </button>
                </div>
              </div>
            )}

            {recommendations.length > 0 && (
              <div className="results-container" id="resultsContainer" style={{ display: 'block' }}>
                <div className="results-header">
                  <i className="fas fa-check-circle"></i>
                  <h3>Your Personalized Recommendations</h3>
                  <p>Based on your answers, here are the best services for you</p>
                </div>

                <div className="recommendations-grid" id="recommendationsGrid">
                  {recommendations.map((rec, idx) => (
                    <div key={idx} className="recommendation-card" data-aos="fade-up" data-aos-delay={idx * 100}>
                      <span className="recommendation-badge">{rec.badge || 'Recommended'}</span>
                      <h4>{rec.title}</h4>
                      <p className="recommendation-desc">{rec.description}</p>
                      <ul className="recommendation-features">
                        {rec.features.map((feature, fIdx) => (
                          <li key={fIdx}><i className="fas fa-check-circle"></i> {feature}</li>
                        ))}
                      </ul>
                      <a href="/contact" className="recommendation-cta">
                        {rec.cta} <i className="fas fa-arrow-right"></i>
                      </a>
                    </div>
                  ))}
                </div>

                <div className="results-actions">
                  <button className="btn-email-results" id="emailResultsBtn" onClick={() => { setShowEmailModal(true); setEmailInput(''); setEmailNotification(''); }}>
                    <i className="fas fa-envelope"></i> Email Results
                  </button>
                  <button className="btn-restart" id="restartBtn" onClick={() => { setRecommendations([]); setQuizStarted(true); setCurrentStep(1); setAnswers({ q1: '', q2: '', q3: '', q4: '', q5: '' }); }}>
                    <i className="fas fa-redo"></i> Take Quiz Again
                  </button>
                  <button className="btn-schedule" id="scheduleConsultation" onClick={() => {
                    const hubMenu = document.getElementById('contactHubMenu');
                    if (hubMenu) hubMenu.classList.remove('active');
                    const scheduleBtn = document.querySelector('.schedule-demo');
                    if (scheduleBtn) {
                      const event = new MouseEvent('click', { bubbles: true, cancelable: true });
                      scheduleBtn.dispatchEvent(event);
                    }
                  }}>
                    <i className="fas fa-calendar-alt"></i> Schedule Consultation
                  </button>
                </div>

                {/* Email Simulation Modal */}
                {showEmailModal && (
                  <div className="email-modal" id="emailModal" style={{ display: 'flex' }}>
                    <div className="email-modal-content">
                      <button className="email-modal-close" onClick={() => setShowEmailModal(false)}><i class="fas fa-times"></i></button>
                      <h4>Get Results via Email</h4>
                      <input 
                        type="email" 
                        placeholder="Your email address" 
                        id="emailInput" 
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                      />
                      <button className="btn-send-email" id="sendEmailBtn" onClick={() => {
                        if (!emailInput) return;
                        setEmailNotification('Sending...');
                        setTimeout(() => {
                          setEmailNotification(`✅ Recommendations simulated sent to ${emailInput}!`);
                          setTimeout(() => {
                            setShowEmailModal(false);
                            setEmailNotification('');
                          }, 1500);
                        }, 1000);
                      }}>
                        <i className="fas fa-paper-plane"></i> Send Recommendations
                      </button>
                      {emailNotification && <p style={{ marginTop: '10px', color: 'var(--accent-color)', fontWeight: 'bold' }}>{emailNotification}</p>}
                      <p className="email-note">We'll never share your email. This is a demo simulation.</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ROI CALCULATOR */}
      <section className="roi-calculator-section">
        <div className="container">
          <div className="roi-header" data-aos="fade-up">
            <span className="roi-badge">💰 CALCULATE SAVINGS</span>
            <h2 className="section-title">See Your Potential ROI</h2>
            <p className="roi-subtitle">Estimate how much you can save with CloudMosaic's cloud solutions</p>
          </div>

          <div className="roi-container" data-aos="fade-up" data-aos-delay="100">
            <div className="calculator-grid">
              <div className="calculator-inputs">
                <h3>Enter Your Current Costs</h3>
                
                <div className="input-group">
                  <label><i className="fas fa-cloud"></i> Monthly Cloud Spend</label>
                  <div className="input-wrapper">
                    <span className="currency">$</span>
                    <input 
                      type="range" 
                      min="1000" 
                      max="100000" 
                      step="1000" 
                      value={cloudSpend} 
                      onChange={(e) => setCloudSpend(parseInt(e.target.value) || 0)}
                    />
                    <input 
                      type="number" 
                      min="1000" 
                      max="100000" 
                      step="1000" 
                      value={cloudSpend} 
                      onChange={(e) => setCloudSpend(Math.min(100000, Math.max(1000, parseInt(e.target.value) || 0)))}
                    />
                  </div>
                  <div className="input-range-value">${formatCurrency(cloudSpend)}/month</div>
                </div>

                <div className="input-group">
                  <label><i className="fas fa-users"></i> Number of Employees</label>
                  <div className="input-wrapper">
                    <input 
                      type="range" 
                      min="10" 
                      max="1000" 
                      step="10" 
                      value={employees} 
                      onChange={(e) => setEmployees(parseInt(e.target.value) || 0)}
                    />
                    <input 
                      type="number" 
                      min="10" 
                      max="1000" 
                      step="10" 
                      value={employees} 
                      onChange={(e) => setEmployees(Math.min(1000, Math.max(10, parseInt(e.target.value) || 0)))}
                    />
                  </div>
                  <div className="input-range-value">{employees} employees</div>
                </div>

                <div className="input-group">
                  <label><i className="fas fa-server"></i> Monthly IT Operations Cost</label>
                  <div className="input-wrapper">
                    <span className="currency">$</span>
                    <input 
                      type="range" 
                      min="1000" 
                      max="50000" 
                      step="500" 
                      value={itCost} 
                      onChange={(e) => setItCost(parseInt(e.target.value) || 0)}
                    />
                    <input 
                      type="number" 
                      min="1000" 
                      max="50000" 
                      step="500" 
                      value={itCost} 
                      onChange={(e) => setItCost(Math.min(50000, Math.max(1000, parseInt(e.target.value) || 0)))}
                    />
                  </div>
                  <div className="input-range-value">${formatCurrency(itCost)}/month</div>
                </div>

                <div className="input-group">
                  <label><i className="fas fa-tasks"></i> Number of Cloud Services</label>
                  <div className="input-wrapper">
                    <input 
                      type="range" 
                      min="1" 
                      max="20" 
                      step="1" 
                      value={services} 
                      onChange={(e) => setServices(parseInt(e.target.value) || 0)}
                    />
                    <input 
                      type="number" 
                      min="1" 
                      max="20" 
                      step="1" 
                      value={services} 
                      onChange={(e) => setServices(Math.min(20, Math.max(1, parseInt(e.target.value) || 0)))}
                    />
                  </div>
                  <div className="input-range-value">{services} services</div>
                </div>

                <div className="calculator-note">
                  <i className="fas fa-info-circle"></i>
                  <p>Based on average savings of 40% from our clients. Adjust sliders to see your potential savings.</p>
                </div>
              </div>

              <div className="calculator-results">
                <h3>Your Estimated Savings</h3>
                <div className="results-summary">
                  <div className="result-item">
                    <span className="result-label">Current Monthly Cost</span>
                    <span className="result-value" id="currentTotal">${formatCurrency(currentTotal)}</span>
                  </div>
                  <div className="result-item">
                    <span className="result-label">CloudMosaic Monthly Cost</span>
                    <span className="result-value savings" id="newTotal">${formatCurrency(newTotal)}</span>
                  </div>
                  <div className="result-item highlight">
                    <span className="result-label">Monthly Savings</span>
                    <span className="result-value" id="monthlySavings">${formatCurrency(monthlySavings)}</span>
                  </div>
                  <div className="result-item annual">
                    <span className="result-label">Annual Savings</span>
                    <span className="result-value" id="annualSavings">${formatCurrency(annualSavings)}</span>
                  </div>
                </div>

                <div className="savings-chart">
                  <div className="chart-bar">
                    <div className="chart-label">Current</div>
                    <div className="bar-container">
                      <div className="bar current-bar" id="currentBar" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                  <div className="chart-bar">
                    <div className="chart-label">With CloudMosaic</div>
                    <div className="bar-container">
                      <div className="bar savings-bar" id="savingsBar" style={{ width: `${(newTotal / currentTotal) * 100}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="savings-percentage">
                  <div className="percentage-circle" id="percentageCircle">
                    <span className="percentage-value" id="savingsPercentage">{savingsPercentage}%</span>
                    <span className="percentage-label">Savings</span>
                  </div>
                </div>

                <div className="roi-cta">
                  <button className="btn-email-results" onClick={() => { setShowRoiEmailModal(true); setRoiEmailInput(''); setRoiNotification(''); }}><i className="fas fa-envelope"></i> Email Results</button>
                  <a href="/contact" className="btn-schedule"><i className="fas fa-calendar-alt"></i> Get Detailed Quote</a>
                </div>
              </div>
            </div>

            <div className="roi-benefits" data-aos="fade-up" data-aos-delay="200">
              <h3>What's Included in Your Savings</h3>
              <div className="benefits-grid">
                <div className="benefit-item">
                  <i className="fas fa-check-circle"></i>
                  <div>
                    <h4>Infrastructure Optimization</h4>
                    <p>Right-sizing resources and eliminating waste</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <i className="fas fa-check-circle"></i>
                  <div>
                    <h4>Automated Management</h4>
                    <p>Reduce manual IT operations costs</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <i className="fas fa-check-circle"></i>
                  <div>
                    <h4>Reserved Instance Pricing</h4>
                    <p>Volume discounts through our partnerships</p>
                  </div>
                </div>
                <div className="benefit-item">
                  <i className="fas fa-check-circle"></i>
                  <div>
                    <h4>24/7 Monitoring Included</h4>
                    <p>No additional costs for support</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Email Modal (for sending ROI results) */}
            {showRoiEmailModal && (
              <div className="email-modal" id="roiEmailModal" style={{ display: 'flex' }}>
                <div className="email-modal-content">
                  <button className="email-modal-close" onClick={() => setShowRoiEmailModal(false)}><i className="fas fa-times"></i></button>
                  <h4>Get Your ROI Report</h4>
                  <p>We'll send you a detailed breakdown of your savings</p>
                  <input 
                    type="email" 
                    placeholder="Your email address" 
                    id="roiEmailInput"
                    value={roiEmailInput}
                    onChange={(e) => setRoiEmailInput(e.target.value)}
                  />
                  <button className="btn-send-email" id="sendRoiEmailBtn" onClick={() => {
                    if (!roiEmailInput) return;
                    setRoiNotification('Sending...');
                    setTimeout(() => {
                      setRoiNotification(`✅ ROI report simulated sent to ${roiEmailInput}!`);
                      setTimeout(() => {
                        setShowRoiEmailModal(false);
                        setRoiNotification('');
                      }, 1500);
                    }, 1000);
                  }}>
                    <i className="fas fa-paper-plane"></i> Send Report
                  </button>
                  {roiNotification && <p style={{ marginTop: '10px', color: 'var(--accent-color)', fontWeight: 'bold' }}>{roiNotification}</p>}
                  <p className="email-note">We'll never share your email. This is a demo simulation.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;