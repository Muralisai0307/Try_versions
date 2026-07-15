import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Services.css';

function Services() {
  const initialServices = [
    {
      icon: 'fa-cloud-upload-alt',
      title: 'Cloud Migration',
      tags: ['AWS', 'Azure', 'GCP'],
      desc: 'Seamless migration with minimal downtime. We handle everything from planning to execution, ensuring 99.9% uptime during transition.',
      features: ['AWS/Azure/GCP certified', 'Lift-and-shift or re-architecture', 'Cost optimization (avg 40% savings)', '24/7 monitoring & support'],
      link: '/contact',
      btnText: 'Get Quote'
    },
    {
      icon: 'fa-shield-alt',
      title: 'Security & Compliance',
      tags: ['GDPR', 'HIPAA', 'SOC2'],
      desc: 'Comprehensive security audits and compliance management. We help you achieve and maintain industry certifications.',
      features: ['Security assessments & audits', 'Compliance automation', 'Penetration testing', '24/7 incident response'],
      link: '/contact',
      btnText: 'Learn More'
    },
    {
      icon: 'fa-users-cog',
      title: 'HR Consulting',
      tags: ['Talent', 'HRMS', 'Payroll'],
      desc: 'Comprehensive HR solutions including recruitment, performance management, and employee engagement strategies.',
      features: ['Talent acquisition & headhunting', 'HRMS implementation', 'Performance management', 'Employee engagement programs'],
      link: '/contact',
      btnText: 'Consult Expert'
    },
    {
      icon: 'fa-robot',
      title: 'AI & Automation',
      tags: ['ML', 'RPA', 'Analytics'],
      desc: 'Intelligent solutions that automate processes and provide actionable insights using cutting-edge AI technologies.',
      features: ['Process automation (RPA)', 'Predictive analytics', 'Custom ML models', 'Business intelligence'],
      link: '/contact',
      btnText: 'Explore AI'
    },
    {
      icon: 'fa-code',
      title: 'Web Applications',
      tags: ['React', 'Node.js', 'Python'],
      desc: 'End-to-end development from architecture to deployment. We build with the latest frameworks and best practices.',
      features: ['React/Angular/Vue frontend', 'Node.js/Python/Java backend', 'Cloud-native architecture', 'Progressive Web Apps (PWA)'],
      link: '/contact',
      btnText: 'Start Project'
    },
    {
      icon: 'fa-server',
      title: 'Managed IT',
      tags: ['24/7', 'Backup', 'Support'],
      desc: 'Proactive monitoring and rapid response to keep your business running 24/7. Average response time under 15 minutes.',
      features: ['24/7 infrastructure monitoring', 'Automated backups & recovery', 'Disaster recovery planning', 'Help desk support'],
      link: '/contact',
      btnText: 'Get Started'
    },
    {
      icon: 'fa-chart-pie',
      title: 'IT Consulting',
      tags: ['Strategy', 'Digital', 'Roadmap'],
      desc: 'Expert guidance for your digital transformation journey. We help businesses modernize their IT infrastructure.',
      features: ['Digital strategy & roadmap', 'Technology architecture review', 'Vendor selection & management', 'Digital transformation'],
      link: '/contact',
      btnText: 'Get Advice'
    },
    {
      icon: 'fa-user-plus',
      title: 'Staff Augmentation',
      tags: ['IT Pros', 'HR Pros', 'Remote'],
      desc: 'Rapid access to highly qualified IT and HR professionals to scale your team. Average placement time: 2 weeks.',
      features: ['Pre-vetted professionals', 'Flexible engagement models', 'Remote or on-site', 'Rapid deployment'],
      link: '/contact',
      btnText: 'Find Talent'
    }
  ];

  const additionalServices = [
    {
      icon: 'fa-database',
      title: 'Data Analytics',
      tags: ['Big Data', 'Visualization', 'Reporting'],
      desc: 'Transform your raw data into actionable business insights with our advanced analytics solutions.',
      features: ['Data warehousing', 'Real-time analytics', 'Interactive dashboards', 'Predictive modeling'],
      link: '/contact',
      btnText: 'Learn More'
    },
    {
      icon: 'fa-mobile-alt',
      title: 'Mobile Development',
      tags: ['iOS', 'Android', 'Cross-platform'],
      desc: 'Create powerful mobile experiences that engage users and drive business growth.',
      features: ['Native iOS/Android apps', 'Cross-platform (React Native)', 'App store deployment', 'Ongoing maintenance'],
      link: '/contact',
      btnText: 'Learn More'
    },
    {
      icon: 'fa-network-wired',
      title: 'DevOps Services',
      tags: ['CI/CD', 'Kubernetes', 'Monitoring'],
      desc: 'Streamline your development and operations with modern DevOps practices and tools.',
      features: ['CI/CD pipeline setup', 'Container orchestration', 'Infrastructure as Code', '24/7 monitoring'],
      link: '/contact',
      btnText: 'Learn More'
    }
  ];

  const [servicesList, setServicesList] = useState(initialServices);
  const [loadedMore, setLoadedMore] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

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

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
      easing: 'ease-in-out'
    });
  }, []);

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setServicesList([...servicesList, ...additionalServices]);
      setLoadedMore(true);
      setIsLoadingMore(false);
    }, 1500);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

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

  // ROI calculations
  const currentTotal = cloudSpend + itCost;
  const savingsRate = 0.40;
  const serviceMultiplier = 1 + (services * 0.02);
  const sizeMultiplier = 1 + (Math.min(employees, 1000) / 1000) * 0.2;
  const effectiveSavingsRate = savingsRate * serviceMultiplier * sizeMultiplier;
  const newTotal = Math.round(currentTotal * (1 - Math.min(effectiveSavingsRate, 0.6)));
  const monthlySavings = currentTotal - newTotal;
  const annualSavings = monthlySavings * 12;
  const savingsPercentage = ((currentTotal - newTotal) / currentTotal * 100).toFixed(1);

  return (
    <>
      <Helmet>
        <title>Our Services - CloudMosaic</title>
        <meta name="description" content="Explore our core service offerings including Cloud Migrations, Enterprise ERP consulting, custom software development, and modern HR strategies." />
      </Helmet>
      <Header />
      
      <section className="page-header">
        <div className="container">
          <h1 data-aos="fade-up">Our Services</h1>
          <p data-aos="fade-up" data-aos-delay="100">Comprehensive IT and Human Resource solutions for modern enterprises</p>
        </div>
      </section>

      <section className="services-full">
        <div className="container">
          <h2 className="section-title text-center" data-aos="fade-up">What We Offer</h2>
          <p className="section-subtitle text-center" data-aos="fade-up" data-aos-delay="100">Hover over cards to explore our services</p>
          
          <div className="service-grid-3d">
            {servicesList.map((service, idx) => (
              <div key={idx} className="service-card-3d" data-aos="flip-left" data-aos-delay={200 + (idx * 50)}>
                <div className="card-front">
                  <div className="service-icon-large">
                    <i className={`fas ${service.icon}`}></i>
                  </div>
                  <h3>{service.title}</h3>
                  <div className="service-tags">
                    {service.tags.map((tag, tIdx) => (
                      <span key={tIdx}>{tag}</span>
                    ))}
                  </div>
                  <div className="card-hint">
                    <i className="fas fa-sync-alt"></i> Hover to flip
                  </div>
                </div>
                <div className="card-back">
                  <h3>{service.title}</h3>
                  <p className="service-desc">{service.desc}</p>
                  <ul className="service-features-3d">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx}><i className="fas fa-check-circle"></i> {feature}</li>
                    ))}
                  </ul>
                  <a href={service.link} className="btn-3d">{service.btnText} <i className="fas fa-arrow-right"></i></a>
                </div>
              </div>
            ))}
          </div>

          {!loadedMore && (
            <div className="text-center" style={{ marginTop: '3rem' }}>
              <button 
                id="loadMoreServices" 
                className="btn-primary" 
                onClick={handleLoadMore} 
                disabled={isLoadingMore}
                style={{ border: 'none', cursor: 'pointer' }}
              >
                {isLoadingMore ? (
                  <>Loading... <i className="fas fa-spinner fa-pulse"></i></>
                ) : (
                  <>Load More Services <i className="fas fa-arrow-down"></i></>
                )}
              </button>
            </div>
          )}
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

      <section className="cta-section">
        <div className="container">
          <h2>Need a Custom Solution?</h2>
          <p>Tell us about your project and we'll create a tailored plan for your business.</p>
          <a href="/contact" className="btn-large">Contact Us Today <i className="fas fa-paper-plane"></i></a>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Services;