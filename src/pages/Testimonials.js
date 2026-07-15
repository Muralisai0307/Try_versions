import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Testimonials.css';

function Testimonials() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
      easing: 'ease-in-out'
    });
  }, []);

  const testimonials = [
    {
      id: 1,
      name: 'John Anderson',
      title: 'CTO, TechCorp International',
      text: 'CloudMosaic transformed our infrastructure completely. Their cloud migration strategy was flawless, and we\'ve seen a 40% reduction in operational costs. The team\'s expertise in AWS is unmatched.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      date: 'March 2024'
    },
    {
      id: 2,
      name: 'Sarah Wilson',
      title: 'HR Director, HealthNet',
      text: 'The HR consulting team helped us build a high-performance culture. They redesigned our entire recruitment process and we\'ve hired 30+ top talents in just 3 months. Outstanding work!',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      date: 'February 2024'
    },
    {
      id: 3,
      name: 'Michael Chen',
      title: 'Operations Manager, FinTech Solutions',
      text: 'Their AI and automation solutions have revolutionized our business processes. We\'ve automated 70% of our manual tasks, and the analytics insights have helped us make data-driven decisions.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/46.jpg',
      date: 'January 2024'
    },
    {
      id: 4,
      name: 'Emily Rodriguez',
      title: 'Marketing Director, RetailPro',
      text: 'The web applications developed by CloudMosaic are not only beautiful but incredibly performant. Our user engagement increased by 200% after the redesign.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/63.jpg',
      date: 'December 2023'
    },
    {
      id: 5,
      name: 'David Kim',
      title: 'IT Director, EduTech Institute',
      text: 'Their managed IT services are exceptional. The team responds to issues within minutes, and their proactive monitoring has prevented several potential outages.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/75.jpg',
      date: 'November 2023'
    }
  ];

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your review! It has been submitted.');
    e.target.reset();
    setRating(0);
    setHoverRating(0);
  };

  return (
    <>
      <Helmet>
        <title>Client Testimonials - CloudMosaic</title>
        <meta name="description" content="Read feedback and reviews from clients who upgraded their cloud and enterprise setups with CloudMosaic." />
      </Helmet>
      <Header />
      
      <section className="page-header">
        <div className="container">
          <h1 data-aos="fade-up">Client Stories</h1>
          <p data-aos="fade-up" data-aos-delay="100">Real feedback from real clients</p>
        </div>
      </section>

      <section className="testimonials-carousel-section">
        <div className="container">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="testimonials-swiper"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="testimonial-card">
                  <div className="testimonial-rating">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`${i < testimonial.rating ? 'fas' : 'far'} fa-star`}></i>
                    ))}
                  </div>
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <div className="testimonial-author">
                    <img src={testimonial.image} alt={testimonial.name} className="author-image" />
                    <div className="author-info">
                      <h4>{testimonial.name}</h4>
                      <p>{testimonial.title}</p>
                      <small className="review-date"><i className="far fa-calendar-alt"></i> {testimonial.date}</small>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="review-form-section">
        <div className="container">
          <div className="review-form-container" data-aos="fade-up">
            <h3>Leave Your Review</h3>
            <form className="review-form" onSubmit={handleReviewSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <input type="text" name="name" placeholder="Your Name" required />
                  <i className="fas fa-user"></i>
                </div>
                <div className="form-group">
                  <input type="email" name="email" placeholder="Your Email" required />
                  <i className="fas fa-envelope"></i>
                </div>
              </div>
              <div className="form-group">
                <select name="service" required>
                  <option value="">Select Service Used</option>
                  <option value="Cloud Services">Cloud Services</option>
                  <option value="HR Consulting">HR Consulting</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Security">Security</option>
                </select>
                <i className="fas fa-tag"></i>
              </div>
              <div className="rating-input">
                <span>Your Rating:</span>
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <i 
                      key={star}
                      className={`${star <= (hoverRating || rating) ? 'fas' : 'far'} fa-star`}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                    ></i>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <textarea name="comment" placeholder="Your Review" rows="4" required></textarea>
                <i className="fas fa-comment"></i>
              </div>
              <button type="submit" className="submit-review">Submit Review <i className="fas fa-paper-plane"></i></button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Testimonials;