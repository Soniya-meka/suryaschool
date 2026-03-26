import React, { useEffect, useState, useRef } from 'react';
import './App.css';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('education');

  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const testimonials = [
    {
      text: "SRI SURYA EM HIGH SCHOOL has been the best decision for my daughter's education. The teachers are incredibly dedicated, and the environment is both challenging and nurturing. She scored 98% in her board exams!",
      author: "Mrs. Sunitha Reddy",
      role: "Parent of Class XII Student",
      avatar: "S",
      color: "linear-gradient(135deg, #ef2a24, #c41e1a)"
    },
    {
      text: "I joined SRI SURYA in class 8 and it completely transformed my academic journey. The science labs, sports facilities, and the support from teachers helped me secure a rank in JEE Mains. Forever grateful!",
      author: "Rahul Varma",
      role: "Alumni – Batch of 2024, IIT Delhi",
      avatar: "R",
      color: "linear-gradient(135deg, #8b5cf6, #6d28d9)"
    },
    {
      text: "As a parent, what I appreciate most is how the school balances academics with sports and arts. My son is not just a good student — he's become a confident, well-rounded young man.",
      author: "Mr. Prakash Rao",
      role: "Parent of Class X Student",
      avatar: "P",
      color: "linear-gradient(135deg, #f59e0b, #d97706)"
    },
    {
      text: "The cultural programs and extracurricular activities at SRI SURYA opened doors I didn't know existed. I won the State Level Debate Championship in Class XI!",
      author: "Ananya Sharma",
      role: "Alumni – Batch of 2023, BITS Pilani",
      avatar: "A",
      color: "linear-gradient(135deg, #10b981, #059669)"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);

    // Reveal animations
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          if (entry.target.classList.contains('stats-grid')) {
            startCounters();
          }
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal, .stats-grid').forEach(el => observer.observe(el));

    // Particle background logic
    const createParticles = () => {
      const container = document.getElementById('particles');
      if (!container) return;
      container.innerHTML = '';
      for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 6 + 2 + 'px';
        p.style.width = size;
        p.style.height = size;
        p.style.left = Math.random() * 100 + '%';
        p.style.top = Math.random() * 100 + '%';
        p.style.animationDuration = Math.random() * 15 + 10 + 's';
        p.style.animationDelay = Math.random() * 5 + 's';
        p.style.background = Math.random() > 0.5 ? '#ef2a24' : '#3b82f6';
        container.appendChild(p);
      }
    };
    createParticles();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const startCounters = () => {
    const counters = document.querySelectorAll('.stat-num, .hs-num');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      let count = 0;
      const speed = target / 50;
      const updateCount = () => {
        if (count < target) {
          count += speed;
          counter.innerText = Math.ceil(count);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <div className="app-container">
      {/* ===================== TOP BAR ===================== */}
      <div className={`top-bar ${isScrolled ? 'hidden' : ''}`} id="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <span><i className="fas fa-phone-alt"></i> 099120 27217</span>
            <span><i className="fas fa-envelope"></i> srisurya2021@gmail.com</span>
          </div>
          <div className="top-bar-right">
            <span><i className="fas fa-clock"></i> Mon – Sat: 8:00 AM – 5:00 PM</span>
            <div className="social-icons">
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== NAVBAR ===================== */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container nav-inner">
          <a href="#home" className="nav-logo">
            <img src="/images/srisurya_logo.jpg" alt="SRI SURYA EM HIGH SCHOOL Logo" className="nav-logo-img" />
            <div className="nav-logo-text">
              <span className="nav-logo-title">SRI SURYA</span>
              <span className="nav-logo-subtitle">EM HIGH SCHOOL</span>
            </div>
          </a>

          <button 
            className={`hamburger ${isMenuOpen ? 'open' : ''}`} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span><span></span><span></span>
          </button>

          <ul className={`nav-links ${isMenuOpen ? 'mobile-open' : ''}`} id="nav-links">
            <li><a href="#home" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</a></li>
            <li className="has-dropdown">
              <a href="#about" className="nav-link">About Us <i className="fas fa-chevron-down"></i></a>
              <ul className="dropdown">
                <li><a href="#about" onClick={() => setIsMenuOpen(false)}>Who We Are</a></li>
                <li><a href="#features" onClick={() => setIsMenuOpen(false)}>What We Do</a></li>
                <li><a href="#stats" onClick={() => setIsMenuOpen(false)}>Achievements</a></li>
              </ul>
            </li>
            <li><a href="#classroom" className="nav-link" onClick={() => setIsMenuOpen(false)}>Academics</a></li>
            <li><a href="#contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
            <li><a href="#contact" className="nav-btn" onClick={() => setIsMenuOpen(false)}>Admissions 2026</a></li>
          </ul>
        </div>
      </nav>

      {/* ===================== HERO SECTION ===================== */}
      <section className="hero" id="home">
        <div className="hero-bg">
          <img src="/images/school_main.jpg" alt="SRI SURYA EM HIGH SCHOOL Campus" className="hero-img" />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-particles" id="particles"></div>

        <div className="container hero-content">
          <h6 className="hero-subtitle animate-fade-up" style={{ animationDelay: '0.2s' }}>Welcome to</h6>
          <h1 className="hero-title animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <span className="school-name-full"><span className="highlight-red">SRI SURYA</span> EM HIGH SCHOOL</span>
          </h1>

          <div className="hero-stats animate-fade-up" style={{ animationDelay: '0.9s' }}>
            <div className="hero-stat">
              <span className="hs-num" data-target="3200">0</span><span className="hs-plus">+</span>
              <p>Students Enrolled</p>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hs-num" data-target="120">0</span><span className="hs-plus">+</span>
              <p>Expert Faculty</p>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hs-num" data-target="25">0</span><span className="hs-plus"></span>
              <p>Years of Excellence</p>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hs-num" data-target="98">0</span><span className="hs-plus">%</span>
              <p>Pass Rate</p>
            </div>
          </div>
        </div>

        <div className="transport-highlights animate-fade-up" style={{ animationDelay: '1.2s' }}>
          <div className="transport-belt">
            <div className="transport-track">
              <img src="/images/bus_1.jpg" alt="School Bus Fleet" />
              <img src="/images/bus_2.jpg" alt="Transport Facility" />
              <img src="/images/school_ext_1.jpg" alt="School Building" />
              <img src="/images/assembly_1.jpg" alt="Student Assembly" />
              <img src="/images/students_parade.jpg" alt="Special Events" />
              <img src="/images/bus_1.jpg" alt="Fleet" />
              <img src="/images/bus_2.jpg" alt="Transport" />
              {/* Duplicate for seamless infinite loop */}
              <img src="/images/bus_1.jpg" alt="School Bus Fleet" aria-hidden="true" />
              <img src="/images/bus_2.jpg" alt="Transport Facility" aria-hidden="true" />
              <img src="/images/school_ext_1.jpg" alt="School Building" aria-hidden="true" />
              <img src="/images/assembly_1.jpg" alt="Student Assembly" aria-hidden="true" />
              <img src="/images/students_parade.jpg" alt="Special Events" aria-hidden="true" />
              <img src="/images/bus_1.jpg" alt="Fleet" aria-hidden="true" />
              <img src="/images/bus_2.jpg" alt="Transport" aria-hidden="true" />
            </div>
          </div>
        </div>

        <a href="#about" className="scroll-down" aria-label="Scroll Down">
          <i className="fas fa-chevron-down"></i>
        </a>
      </section>

      {/* ===================== ABOUT SECTION ===================== */}
      <section className="about section" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-img-wrap reveal">
              <img src="/images/about_real.jpg" alt="Campus" className="about-img" />
              <div className="about-img-badge">
                <div className="badge-inner">
                  <span className="badge-num">25+</span>
                  <span className="badge-text">Years of<br/>Excellence</span>
                </div>
              </div>
            </div>

            <div className="about-content reveal reveal-right">
              <div className="section-tag">About SRI SURYA</div>
              <h2 className="section-title">Shaping Tomorrow's<br /><span className="highlight">Leaders Today</span></h2>
              <p className="about-lead">
                SRI SURYA EM HIGH SCHOOL is a premier educational institution dedicated to holistic development of students through academic excellence, character building, and co-curricular achievements.
              </p>
              <p className="about-text">
                Established in 1999, our school has been a beacon of quality education with state-of-the-art infrastructure, experienced faculty, and a nurturing environment that brings out the best in every child.
              </p>
              <div className="about-features">
                <div className="af-item">
                  <div className="af-icon"><i className="fas fa-microscope"></i></div>
                  <div>
                    <strong>Modern Labs</strong>
                    <p>Fully equipped Science, Computer & Language labs</p>
                  </div>
                </div>
                <div className="af-item">
                  <div className="af-icon"><i className="fas fa-book-open"></i></div>
                  <div>
                    <strong>Rich Library</strong>
                    <p>Over 15,000 books, journals & digital resources</p>
                  </div>
                </div>
                <div className="af-item">
                  <div className="af-icon"><i className="fas fa-trophy"></i></div>
                  <div>
                    <strong>Award Winning</strong>
                    <p>District & State level academic & sports awards</p>
                  </div>
                </div>
                <div className="af-item">
                  <div className="af-icon"><i className="fas fa-shield-alt"></i></div>
                  <div>
                    <strong>Safe Campus</strong>
                    <p>CCTV surveillance, on-site medical team & guards</p>
                  </div>
                </div>
              </div>
              <a href="#contact" className="btn btn-primary">Get Admission Info <i className="fas fa-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FEATURES / WHY CHOOSE US ===================== */}
      <section className="features section" id="features">
        <div className="features-bg"></div>
        <div className="container">
          <div className="section-header text-center reveal">
            <div className="section-tag">Why Choose Us</div>
            <h2 className="section-title">Why SRI SURYA EM HIGH SCHOOL?</h2>
            <p className="section-desc">We deliver a world-class education experience that prepares students for life beyond the classroom.</p>
          </div>

          <div className="features-tabs reveal">
            <div className="tab-buttons">
              <button 
                className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
                onClick={() => setActiveTab('education')}
              >
                <i className="fas fa-graduation-cap"></i> Best Education
              </button>
              <button 
                className={`tab-btn ${activeTab === 'faculty' ? 'active' : ''}`}
                onClick={() => setActiveTab('faculty')}
              >
                <i className="fas fa-chalkboard-teacher"></i> Expert Faculty
              </button>
              <button 
                className={`tab-btn ${activeTab === 'campus' ? 'active' : ''}`}
                onClick={() => setActiveTab('campus')}
              >
                <i className="fas fa-university"></i> World-Class Campus
              </button>
            </div>

            <div className="tab-panels">
              {activeTab === 'education' && (
                <div className="tab-panel active">
                  <div className="tab-panel-content">
                    <div className="tab-text">
                      <h3>Excellence in Education</h3>
                      <p>Our curriculum is designed to challenge and inspire students, combining rigorous academics with innovative teaching methods. We follow CBSE guidelines enhanced with our own enrichment programs.</p>
                      <ul className="tab-list">
                        <li><i className="fas fa-check-circle"></i> CBSE Affiliated Curriculum (Class I–XII)</li>
                        <li><i className="fas fa-check-circle"></i> Personalized learning approach</li>
                        <li><i className="fas fa-check-circle"></i> Regular assessments & feedback</li>
                        <li><i className="fas fa-check-circle"></i> Digital learning integration</li>
                      </ul>
                      <a href="#about" className="btn btn-primary btn-sm">Explore More</a>
                    </div>
                    <img src="/images/classroom.png" alt="Best Education" className="tab-img" />
                  </div>
                </div>
              )}
              {activeTab === 'faculty' && (
                <div className="tab-panel active">
                  <div className="tab-panel-content">
                    <div className="tab-text">
                      <h3>Experienced Expert Faculty</h3>
                      <p>Our team of 120+ dedicated educators bring passion, expertise, and years of experience to every classroom. Many hold advanced degrees from prestigious universities.</p>
                      <ul className="tab-list">
                        <li><i className="fas fa-check-circle"></i> 120+ qualified teachers</li>
                        <li><i className="fas fa-check-circle"></i> Regular professional development</li>
                        <li><i className="fas fa-check-circle"></i> Student-centered teaching approach</li>
                        <li><i className="fas fa-check-circle"></i> Mentorship programs</li>
                      </ul>
                      <a href="#contact" className="btn btn-primary btn-sm">Meet Our Faculty</a>
                    </div>
                    <img src="/images/teacher.png" alt="Expert Faculty" className="tab-img" />
                  </div>
                </div>
              )}
              {activeTab === 'campus' && (
                <div className="tab-panel active">
                  <div className="tab-panel-content">
                    <div className="tab-text">
                      <h3>World-Class Campus Facilities</h3>
                      <p>Spanning 15 acres, our campus is a vibrant hub of learning and activity. With modern infrastructure designed to support every aspect of student growth and development.</p>
                      <ul className="tab-list">
                        <li><i className="fas fa-check-circle"></i> 15-acre eco-friendly campus</li>
                        <li><i className="fas fa-check-circle"></i> Olympic-size swimming pool & sports complex</li>
                        <li><i className="fas fa-check-circle"></i> State-of-the-art auditorium</li>
                        <li><i className="fas fa-check-circle"></i> Smart classrooms & labs</li>
                      </ul>
                      <a href="#about" className="btn btn-primary btn-sm">View Campus Tour</a>
                    </div>
                    <img src="/images/about_real.jpg" alt="Campus Facilities" className="tab-img" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== STATS SECTION ===================== */}
      <section className="stats section" id="stats">
        <div className="stats-overlay"></div>
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card reveal">
              <div className="stat-icon"><i className="fas fa-user-graduate"></i></div>
              <div className="stat-num" data-target="3200">0</div>
              <div className="stat-suffix">+</div>
              <div className="stat-label">Students Enrolled</div>
            </div>
            <div className="stat-card reveal" style={{ animationDelay: '0.1s' }}>
              <div className="stat-icon"><i className="fas fa-chalkboard-teacher"></i></div>
              <div className="stat-num" data-target="120">0</div>
              <div className="stat-suffix">+</div>
              <div className="stat-label">Expert Teachers</div>
            </div>
            <div className="stat-card reveal" style={{ animationDelay: '0.2s' }}>
              <div className="stat-icon"><i className="fas fa-medal"></i></div>
              <div className="stat-num" data-target="540">0</div>
              <div className="stat-suffix">+</div>
              <div className="stat-label">Awards Won</div>
            </div>
            <div className="stat-card reveal" style={{ animationDelay: '0.3s' }}>
              <div className="stat-icon"><i className="fas fa-percentage"></i></div>
              <div className="stat-num" data-target="98">0</div>
              <div className="stat-suffix">%</div>
              <div className="stat-label">Pass Rate</div>
            </div>
            <div className="stat-card reveal" style={{ animationDelay: '0.4s' }}>
              <div className="stat-icon"><i className="fas fa-calendar-check"></i></div>
              <div className="stat-num" data-target="25">0</div>
              <div className="stat-suffix">+</div>
              <div className="stat-label">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== ACADEMICS ===================== */}
      <section className="classroom section" id="classroom">
        <div className="container">
          <div className="section-header text-center reveal">
            <div className="section-tag">Academics</div>
            <h2 className="section-title">Your Classroom, <span className="highlight">Your World</span></h2>
            <p className="section-desc">Explore our enriching academic offerings designed to ignite curiosity and foster a love of learning.</p>
          </div>

          <div className="classroom-grid">
            {[
              { icon: 'flask', title: 'Science & Technology', color: '#1d4ed8', desc: 'Hands-on labs, research projects, and science olympiad training.' },
              { icon: 'calculator', title: 'Mathematics', color: '#6d28d9', desc: 'Building strong analytical and problem-solving skills from foundation up.' },
              { icon: 'language', title: 'Languages', color: '#d97706', desc: 'Focus on communication, comprehension, and creative writing skills.' },
              { icon: 'paint-brush', title: 'Arts & Culture', color: '#059669', desc: 'Nurturing creativity and self-expression in a vibrant environment.' },
              { icon: 'running', title: 'Sports', color: '#dc2626', desc: 'Our students represent at state and national level championships.' },
              { icon: 'laptop-code', title: 'Digital Literacy', color: '#0891b2', desc: 'Preparing students for the technology-driven future economy.' }
            ].map((item, idx) => (
              <div key={idx} className="classroom-card reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="cc-icon" style={{ background: item.color }}>
                  <i className={`fas fa-${item.icon}`}></i>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <a href="#contact" className="cc-link">Learn More <i className="fas fa-arrow-right"></i></a>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ===================== CTA SECTION ===================== */}
      <section className="cta-section section">
        <div className="cta-overlay"></div>
        <div className="cta-bg"></div>
        <div className="container cta-content reveal">
          <div className="cta-left">
            <div className="section-tag light">Admissions 2026–27 Open</div>
            <h2 className="section-title white">Join the SRI SURYA Family<br /><span className="highlight-light">Start Your Journey Today</span></h2>
            <p>Limited seats available. Applications for Academic Year 2026–27 are now open. Register early to secure your spot.</p>
            <div className="cta-btns">
              <a href="#contact" className="btn btn-primary">Apply Now</a>
              <a href="tel:+919876543210" className="btn btn-outline-light"><i className="fas fa-phone-alt"></i> Call Us</a>
            </div>
          </div>
          <div className="cta-right">
            <img src="/images/srisurya_logo.jpg" alt="SRI SURYA EM HIGH SCHOOL Logo" className="cta-logo-img" />
          </div>
        </div>
      </section>

      {/* ===================== CONTACT ===================== */}
      <section className="contact section" id="contact">
        <div className="container">
          <div className="section-header text-center reveal">
            <div className="section-tag">Contact Us</div>
            <h2 className="section-title">Let's Keep In <span className="highlight">Touch</span></h2>
            <p className="section-desc">We'd love to hear from you. Fill out the form and our team will reach out shortly.</p>
          </div>

          <div className="contact-grid">
            <div className="contact-info reveal">
              <div className="ci-item">
                <div className="ci-icon"><i className="fas fa-map-marker-alt"></i></div>
                <div>
                  <strong>Address</strong>
                  <p>V999+W9C, Gollagudem, Nallamadu, Andhra Pradesh 534406</p>
                </div>
              </div>
              <div className="ci-item">
                <div className="ci-icon"><i className="fas fa-phone-alt"></i></div>
                <div>
                  <strong>Phone</strong>
                  <p>099120 27217</p>
                </div>
              </div>
              <div className="ci-item">
                <div className="ci-icon"><i className="fas fa-envelope"></i></div>
                <div>
                  <strong>Email</strong>
                  <p>srisurya2021@gmail.com</p>
                </div>
              </div>
              <div className="contact-social">
                <a href="#" className="cs-icon"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="cs-icon"><i className="fab fa-twitter"></i></a>
                <a href="#" className="cs-icon"><i className="fab fa-instagram"></i></a>
                <a href="#" className="cs-icon"><i className="fab fa-youtube"></i></a>
              </div>
            </div>

            <form className="contact-form reveal reveal-right" onSubmit={(e) => { e.preventDefault(); alert('Message Sent Successfully!'); }}>
              <div className="form-row">
                <div className="form-group">
                  <label>Parent's Name *</label>
                  <input type="text" placeholder="Enter your name" required />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" required />
                </div>
              </div>
              <div className="form-group full">
                <label>Message</label>
                <textarea rows="4" placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" className="btn btn-primary full-width">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="footer">
        <div className="footer-top">
          <div className="container footer-grid">
            <div className="footer-col footer-brand">
              <div className="footer-logo">
                <img src="/images/srisurya_logo.jpg" alt="SRI SURYA EM HIGH SCHOOL Logo" className="footer-logo-img" />
              </div>
              <p>Nurturing Excellence, Building Futures since 1999. Providing world-class education for tomorrow's leaders.</p>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>

                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <ul className="footer-contact">
                <li><i className="fas fa-map-marker-alt"></i> Nallamadu, AP</li>
                <li><i className="fas fa-phone-alt"></i> 099120 27217</li>
                <li><i className="fas fa-envelope"></i> srisurya2021@gmail.com</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <p>&copy; 2026 SRI SURYA EM HIGH SCHOOL. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* ===================== COMPONENTS ===================== */}
      {showBackToTop && (
        <button className="back-to-top visible" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <i className="fas fa-chevron-up"></i>
        </button>
      )}

      {isVideoModalOpen && (
        <div className="modal-overlay visible" onClick={() => setIsVideoModalOpen(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsVideoModalOpen(false)}><i className="fas fa-times"></i></button>
            <iframe 
              width="100%" 
              height="400" 
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
              frameBorder="0" 
              allow="autoplay; encrypted-media" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
