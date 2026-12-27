import HolographicGyroscope from './HolographicGyroscope'
import { useEffect, useState } from 'react'
import './App.css'
import AuroraBackground from './AuroraBackground'

function App() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState('')

  const technologies = [
    'React',
    'JavaScript',
    'Python',
    'Java',
    'MySQL',
    'MongoDB'
  ]

  const socialLinks = [
    {
      name: 'GitHub',
      description: 'Explore my repositories and projects.',
      url: 'https://github.com/SiddhantShukla12x',
      label: 'Visit GitHub ↗'
    },
    {
      name: 'LinkedIn',
      description: 'Connect with me professionally.',
      url: 'https://www.linkedin.com/in/siddhant-shukla-37a6983b6',
      label: 'Visit LinkedIn ↗'
    }
  ]

  const projectTech = [
    'Python',
    'Flask',
    'MySQL',
    'SQLAlchemy',
    'JavaScript'
  ]

  const projectFeatures = [
    'Citizen complaint reporting',
    'Unique complaint ticket generation',
    'Complaint status tracking',
    'Admin dashboard and complaint management',
    'Department and ward-based access control',
    'Complaint image uploads and history'
  ]

  const handleContactSubmit = async (event) => {
    event.preventDefault()

    setIsSubmitting(true)
    setFormStatus('')

    const formData = new FormData(event.target)

    try {
      const response = await fetch(
        'https://formspree.io/f/mkjbkjby',
        {
          method: 'POST',
          body: formData,
          headers: {
            Accept: 'application/json'
          }
        }
      )

      if (response.ok) {
        setFormStatus('success')
        event.target.reset()
      } else {
        setFormStatus('error')
      }
    } catch (error) {
      setFormStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    const sections = document.querySelectorAll(
      '.about-section, .highlight-card, .education-section, .education-card, .project-card, .contact-section'
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <main className="portfolio">
      <AuroraBackground />

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          SIDDHANT<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </nav>


      ```jsx
{/* Hero Section */}
<section className="hero" id="home">

  {/* Left Side - Profile and Introduction */}
  <div className="hero-content">

    {/* Profile Photo */}
    <div className="hero-profile">
      <img
        src="/images/profile.jpeg"
        alt="Siddhant Shukla"
      />
    </div>

    <p className="eyebrow">
      <span className="status-dot"></span>
      FULL-STACK DEVELOPER
    </p>

    <p className="hero-greeting">Hello, I'm</p>

    <h1>
      Siddhant
      <br />
      <span>Shukla.</span>
    </h1>

    <h2 className="hero-subtitle">
      Building digital experiences
      <br />
      beyond limits.
    </h2>

    <p className="hero-description">
      I develop modern web applications and explore
      backend technologies, programming languages
      and database systems to turn ideas into
      meaningful digital experiences.
    </p>

    <div className="tech-stack">
      {technologies.map((tech) => (
        <span key={tech} className="tech-item">
          {tech}
        </span>
      ))}
    </div>

    <div className="hero-buttons">
      <a href="#projects" className="primary-button">
        Explore My Work ↗
      </a>

      <a href="#about" className="secondary-button">
        More About Me
      </a>

      <a
        href="/documents/Siddhant_Shukla_Resume.pdf"
        download="Siddhant_Shukla_Resume.pdf"
        className="secondary-button resume-button"
      >
        <span>↓</span> Download Resume
      </a>
    </div>

  </div>

  {/* Right Side - Holographic Gyroscope */}
  <div className="hero-visual">
    <div className="hero-hologram">
      <HolographicGyroscope />
    </div>
  </div>

</section>
```


      {/* About Section */}
      <section className="about-section" id="about">
        <p className="eyebrow">01 / ABOUT ME</p>

        <div className="about-content">
          <div className="about-heading">
            <h2>
              Curious mind.
              <br />
              <span>Creative builder.</span>
            </h2>
          </div>

          <div className="about-description">
            <p>
              I'm Siddhant, a developer interested in building
              meaningful digital experiences through modern
              web technologies.
            </p>

            <p>
              I enjoy exploring frontend development, backend
              systems, databases and programming languages.
              I'm continuously learning, experimenting and
              turning ideas into practical projects.
            </p>

            <p>
              My goal is to create applications that are not
              only functional, but also intuitive and visually
              engaging.
            </p>
          </div>
        </div>

        <div className="about-highlights">
          <div className="highlight-card">
            <span className="highlight-number">01</span>
            <h3>Web Development</h3>
            <p>Building modern and responsive web experiences.</p>
          </div>

          <div className="highlight-card">
            <span className="highlight-number">02</span>
            <h3>Backend & Databases</h3>
            <p>Exploring server-side logic and data management.</p>
          </div>

          <div className="highlight-card">
            <span className="highlight-number">03</span>
            <h3>Continuous Learning</h3>
            <p>Learning new technologies and improving through projects.</p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="education-section" id="education">
        <p className="eyebrow">02 / EDUCATION</p>

        <div className="education-heading">
          <h2>
            My academic <span>journey.</span>
          </h2>

          <p>
            Building my foundation in computer applications
            and technology.
          </p>
        </div>

        <article className="education-card">
          <div className="education-icon">
            <span>ED</span>
          </div>

          <div className="education-details">
            <div className="education-meta">
              <span>UNDERGRADUATE DEGREE</span>
              <span className="education-status">
                <span></span>
                CURRENTLY PURSUING
              </span>
            </div>

            <h3>Bachelor of Computer Applications</h3>

            <h4>
              Mahatma Gandhi Kashi Vidyapith (MGKVP)
            </h4>

            <p className="education-description">
              Pursuing a BCA degree with an academic focus
              on computer science, programming, database
              management and networking.
            </p>

            <div className="education-bottom">
              <div>
                <span className="education-label">CURRENT STATUS</span>
                <strong>6th Semester</strong>
              </div>

              <div>
                <span className="education-label">EXPECTED GRADUATION</span>
                <strong>2027</strong>
              </div>
            </div>

            <div className="education-subjects">
              <span>Programming</span>
              <span>DBMS</span>
              <span>Computer Networks</span>
              <span>Software Project Management</span>
            </div>
          </div>
        </article>
      </section>

      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <p className="eyebrow">03 / SELECTED WORK</p>

        <div className="projects-heading">
          <h2>
            Projects that <span>matter.</span>
          </h2>

          <p>
            A selection of ideas transformed into practical
            digital solutions.
          </p>
        </div>

        <article className="project-card">
          {/* Project Visual */}
          <div className="project-visual">
            <div className="project-visual-top">
              <span>FEATURED PROJECT</span>
              <span>01 / 01</span>
            </div>

            <div className="civic-visual-content">
              <span className="civic-icon">C.</span>

              <p className="civic-visual-label">
                CITIZEN SERVICES PLATFORM
              </p>

              <h3>
                Civic<span>Saathi</span>
              </h3>

              <div className="civic-visual-line"></div>

              <p className="civic-visual-caption">
                REPORT. TRACK. RESOLVE.
              </p>
            </div>

            <span className="project-visual-footer">
              SMART CIVIC ISSUE MANAGEMENT
            </span>
          </div>

          {/* Project Information */}
          <div className="project-details">
            <div className="project-meta">
              <span>BACKEND DEVELOPMENT CONTRIBUTOR</span>
              <span>2026</span>
            </div>

            <div className="project-title-area">
              <h3>CivicSaathi</h3>

              <h4>
                Smart Citizen Civic Issue Reporting
                & Resolution System
              </h4>
            </div>

            <p className="project-description">
              CivicSaathi is a civic issue management platform
              designed to help citizens report local problems
              and monitor their resolution through a structured
              complaint management system.
            </p>

            {/* Technologies */}
            <div className="project-tech-area">
              <h4>TECHNOLOGIES USED</h4>

              <div className="project-tech">
                {projectTech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            {/* Project Features */}
            <div className="project-feature-area">
              <h4>KEY FEATURES</h4>

              <div className="project-features">
                {projectFeatures.map((feature, index) => (
                  <div className="project-feature" key={feature}>
                    <span>0{index + 1}</span>
                    <p>{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Footer */}
            <div className="project-bottom">
              <span>COLLEGE MINOR PROJECT</span>

              <span className="project-status">
                <span></span>
                DEVELOPMENT PROJECT
              </span>
            </div>

            {/* Project Action */}
            <div className="project-actions">
              <span className="project-coming-soon">
                LIVE DEMO COMING SOON
                <span>↗</span>
              </span>
            </div>
          </div>
        </article>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <p className="eyebrow">04 / GET IN TOUCH</p>

        <h2>
          Let's create something
          <br />
          <span>great together.</span>
        </h2>

        <p className="contact-description">
          Have a project idea, opportunity or just want to connect?
          Feel free to send me a message using the form below.
        </p>

        {/* Contact Form */}
        <form
          className="contact-form"
          onSubmit={handleContactSubmit}
        >
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="What would you like to discuss?"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="6"
              placeholder="Write your message here..."
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="primary-button contact-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending Message...' : 'Send Message ↗'}
          </button>

          {formStatus === 'success' && (
            <p className="form-success" role="status">
              Your message has been sent successfully. Thank you for reaching out!
            </p>
          )}

          {formStatus === 'error' && (
            <p className="form-error" role="alert">
              Something went wrong. Please try again or email me directly.
            </p>
          )}
        </form>

        {/* Social Links */}
        <div className="social-links">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
            >
              <div>
                <h3>{social.name}</h3>
                <p>{social.description}</p>
              </div>

              <span>{social.label}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 — SIDDHANT SHUKLA. ALL RIGHTS RESERVED.
        </p>

        <div className="footer-links">
          <a
            href="https://github.com/SiddhantShukla12x"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/siddhant-shukla-37a6983b6"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:siddhushukla.4671@gmail.com">
            Email
          </a>
        </div>
      </footer>
    </main>
  )
}

export default App
