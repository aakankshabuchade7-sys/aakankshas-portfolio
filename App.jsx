
import { useState } from 'react'
import './App.css'

function App() {
  const [chatOpen, setChatOpen] = useState(false)
  const [message, setMessage] = useState('')

  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hi! Welcome to my portfolio. You can ask me about my skills, projects, education or contact details."
    }
  ])

  // PROJECTS
  const projects = [
    {
      number: '01',
      title: 'Zoo Ticket Booking Management System',
      description:
        'A web-based application developed to manage zoo visitors, ticket bookings, ticket categories and pricing. It helps reduce manual work and improves ticket management.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      features: [
        'Animal and ticket management',
        'Indian and foreign visitor tickets',
        'Ticket search and reports'
      ]
    },
    {
      number: '02',
      title: 'Vehicle Service Center System',
      description:
        'A vehicle service management application designed to organize customer details, vehicle information and service records efficiently.',
      technologies: ['Java', 'Spring Boot', 'Hibernate', 'MySQL'],
      features: [
        'Customer and vehicle management',
        'Service record management',
        'Database integration'
      ]
    }
  ]

  // SKILLS
  const skillGroups = [
    {
      title: 'Programming Languages',
      icon: '💻',
      skills: ['Java', 'JavaScript']
    },
    {
      title: 'Backend Development',
      icon: '⚙️',
      skills: ['Spring Boot', 'Hibernate', 'JDBC', 'REST API']
    },
    {
      title: 'Frontend Development',
      icon: '🌐',
      skills: ['HTML5', 'CSS3', 'React JS', 'Bootstrap']
    },
    {
      title: 'Database & Tools',
      icon: '🛠️',
      skills: ['MySQL', 'Git', 'GitHub', 'Postman', 'Eclipse', 'VS Code']
    }
  ]

  // CERTIFICATIONS
  const certificates = [
    'Full Stack Java Development – Kiran Academy (2026)',
    'SQL Certification – Kiran Academy (2026)',
    'WISE – Women in AI for Skills and Employability (2026)',
    'AI Skills Passport – Microsoft'
  ]

  // CHATBOT FUNCTION
  function sendMessage(e) {
    e.preventDefault()

    if (!message.trim()) return

    const userMessage = message.trim()
    const question = userMessage.toLowerCase()

    let answer =
      'Thank you for your interest! For more details, please contact me at aakankshabuchade7@gmail.com.'

    if (
      question.includes('skill') ||
      question.includes('technology') ||
      question.includes('tech')
    ) {
      answer =
        'My technical skills include Java, JavaScript, HTML, CSS, React JS, Spring Boot, Hibernate, JDBC, REST API and MySQL.'
    } else if (question.includes('project')) {
      answer =
        'I have developed two projects: Zoo Ticket Booking Management System and Vehicle Service Center System.'
    } else if (
      question.includes('education') ||
      question.includes('degree')
    ) {
      answer =
        'I completed my Bachelor of Computer Applications from Savitribai Phule Pune University, Huzurpaga College, Pune.'
    } else if (
      question.includes('contact') ||
      question.includes('email') ||
      question.includes('phone')
    ) {
      answer =
        'You can contact me at aakankshabuchade7@gmail.com or call +91-7350958295.'
    } else if (
      question.includes('certificate') ||
      question.includes('certification')
    ) {
      answer =
        'My certifications include Full Stack Java, SQL, WISE Women in AI and Microsoft AI Skills Passport.'
    } else if (
      question.includes('resume') ||
      question.includes('cv')
    ) {
      answer =
        'You can download my resume using the Download Resume button in the introduction section.'
    } else if (
      question.includes('hello') ||
      question.includes('hi') ||
      question.includes('hey')
    ) {
      answer =
        'Hello! Thanks for visiting my portfolio. You can ask me about my skills, projects, education or contact details.'
    }

    setMessages(prev => [
      ...prev,
      { sender: 'user', text: userMessage },
      { sender: 'bot', text: answer }
    ])

    setMessage('')
  }

  return (
    <div className="portfolio">

      {/* ================= HOME SECTION ================= */}

      <section className="home section" id="home">

        <div className="home-content">

          <p className="welcome">
            HELLO, WELCOME TO MY PORTFOLIO
          </p>

          <h1>
            Hi, I'm
            <span className="main-name">
              Aakanksha
            </span>
            <span className="full-name">
              Ganesh Buchade
            </span>
          </h1>

          <h2>
            BCA Graduate <span>|</span> Java <span>|</span> Web Development
          </h2>

          <p className="description">
            I am a BCA graduate with knowledge of Java and Full Stack
            Development. I enjoy building user-friendly applications,
            learning new technologies and solving real-world problems
            through programming.
          </p>

          <div className="home-buttons">

            <a href="#projects" className="btn">
              Explore My Work
            </a>

            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>

            <a
              href="/resume.pdf"
              download
              className="btn btn-resume"
            >
              Download Resume ↓
            </a>

          </div>

          <div className="social-links">

            <a href="mailto:aakankshabuchade7@gmail.com">
              Email
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

          </div>

        </div>

        {/* PROFILE PHOTO */}

        <div className="profile">

          <div className="profile-frame">

            <img
              src="/profile.jpg"
              alt="Aakanksha Ganesh Buchade"
            />

          </div>

          <p className="profile-caption">
            Full Stack Java Developer
          </p>

        </div>

      </section>

      {/* ================= ABOUT SECTION ================= */}

      <section className="section" id="about">

        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>
            About <span>Me</span>
          </h2>
        </div>

        <div className="about-content">

          <div className="about-card">

            <h3>Who Am I?</h3>

            <p>
              Hello! I am Aakanksha Ganesh Buchade, a Bachelor of
              Computer Applications graduate from Savitribai Phule
              Pune University.
            </p>

            <p>
              I have knowledge of Java Full Stack Development,
              including frontend and backend technologies, database
              integration and API development.
            </p>

            <p>
              I am passionate about learning, developing practical
              applications and improving my technical skills.
              I am looking forward to starting my career in the
              IT industry.
            </p>

          </div>

          <div className="about-highlights">

            <div className="highlight-card">
              <span>🎓</span>

              <div>
                <h3>BCA Graduate</h3>
                <p>Savitribai Phule Pune University</p>
              </div>
            </div>

            <div className="highlight-card">
              <span>🏆</span>

              <div>
                <h3>Academic Achievement</h3>
                <p>First Rank – Third Year BCA</p>
              </div>
            </div>

            <div className="highlight-card">
              <span>📚</span>

              <div>
                <h3>Professional Training</h3>
                <p>Full Stack Java – Kiran Academy</p>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* ================= SKILLS SECTION ================= */}

      <section className="section" id="skills">

        <div className="section-heading">
          <p>WHAT I WORK WITH</p>

          <h2>
            Technical <span>Skills</span>
          </h2>
        </div>

        <div className="skills-grid">

          {skillGroups.map((group, index) => (

            <div className="skill-card" key={index}>

              <div className="skill-icon">
                {group.icon}
              </div>

              <h3>{group.title}</h3>

              <div className="skill-tags">

                {group.skills.map(skill => (
                  <span key={skill}>
                    {skill}
                  </span>
                ))}

              </div>

            </div>

          ))}

        </div>

        <div className="soft-skills">

          <h3>Soft Skills</h3>

          <div className="skill-tags">
            <span>Teamwork</span>
            <span>Problem Solving</span>
            <span>Communication</span>
            <span>Quick Learning</span>
          </div>

        </div>

      </section>

      {/* ================= PROJECTS SECTION ================= */}

      <section className="section" id="projects">

        <div className="section-heading">
          <p>MY RECENT WORK</p>

          <h2>
            Featured <span>Projects</span>
          </h2>
        </div>

        <div className="projects-grid">

          {projects.map(project => (

            <div className="project-card" key={project.number}>

              <div className="project-number">
                {project.number}
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <h4>Key Features</h4>

              <ul>

                {project.features.map(feature => (
                  <li key={feature}>
                    {feature}
                  </li>
                ))}

              </ul>

              <div className="skill-tags">

                {project.technologies.map(tech => (
                  <span key={tech}>
                    {tech}
                  </span>
                ))}

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ================= EDUCATION SECTION ================= */}

      <section className="section" id="education">

        <div className="section-heading">
          <p>MY LEARNING JOURNEY</p>

          <h2>
            Education & <span>Achievement</span>
          </h2>
        </div>

        <div className="timeline">

          <div className="timeline-card">

            <span className="timeline-year">
              2023 – 2026
            </span>

            <h3>Bachelor of Computer Applications</h3>

            <p>Savitribai Phule Pune University</p>
            <p>Huzurpaga College, Pune</p>

            <p className="muted">
              SGPA: 8.96
            </p>

          </div>

          <div className="timeline-card">

            <span className="timeline-year">
              2026
            </span>

            <h3>Full Stack Java Development</h3>

            <p>Kiran Academy</p>

            <p className="muted">
              Professional Training
            </p>

          </div>

        </div>

        <div className="achievement-card">

          <span>🏆</span>

          <div>
            <h3>Secured First Rank – Third Year BCA</h3>
            <p>Academic Achievement · 2026</p>
          </div>

        </div>

      </section>

      {/* ================= CERTIFICATIONS SECTION ================= */}

      <section className="section" id="certifications">

        <div className="section-heading">
          <p>MY PROFESSIONAL DEVELOPMENT</p>

          <h2>
            Certifications & <span>Learning</span>
          </h2>
        </div>

        <div className="certification-list">

          {certificates.map((certificate, index) => (

            <div className="certificate-card" key={index}>

              <span>🏅</span>
              <p>{certificate}</p>

            </div>

          ))}

        </div>

      </section>

      {/* ================= CONTACT SECTION ================= */}

      <section className="section" id="contact">

        <div className="section-heading">
          <p>GET IN TOUCH</p>

          <h2>
            Let's <span>Connect</span>
          </h2>
        </div>

        <div className="contact-content">

          <div className="contact-info">

            <h3>Let's Start a Conversation</h3>

            <p>
              I am actively looking for opportunities to begin
              my career in the IT industry. If you have an
              opportunity or would like to connect, feel free
              to contact me.
            </p>

            <a href="mailto:aakankshabuchade7@gmail.com">
              ✉️ aakankshabuchade7@gmail.com
            </a>

            <a href="tel:+917350958295">
              📞 +91-7350958295
            </a>

            <p>
              📍 Pune, Maharashtra, India
            </p>

          </div>

          <div className="contact-card">

            <span className="contact-icon">
              ✉️
            </span>

            <h3>Have an Opportunity?</h3>

            <p>
              I would be happy to connect and discuss
              opportunities.
            </p>

            <a
              className="btn"
              href="mailto:aakankshabuchade7@gmail.com?subject=Job%20Opportunity"
            >
              Send an Email
            </a>

          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <p>Designed & Built with React JS</p>
        <p>© 2026 All Rights Reserved.</p>

      </footer>

      {/* ================= CHATBOT ================= */}

      <button
        className="chat-toggle"
        onClick={() => setChatOpen(!chatOpen)}
        aria-label="Toggle portfolio assistant"
      >
        {chatOpen ? '✕' : '💬'}
      </button>

      {chatOpen && (

        <div className="chat-window">

          <div className="chat-header">

            <div>
              <h3>Portfolio Assistant</h3>
              <p>Ask me anything</p>
            </div>

            <button
              onClick={() => setChatOpen(false)}
              aria-label="Close chatbot"
            >
              ✕
            </button>

          </div>

          <div className="chat-messages">

            {messages.map((item, index) => (

              <div
                className={`chat-message ${item.sender}`}
                key={index}
              >
                {item.text}
              </div>

            ))}

          </div>

          <form
            className="chat-form"
            onSubmit={sendMessage}
          >

            <input
              type="text"
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Ask about my portfolio..."
            />

            <button type="submit">
              ➤
            </button>

          </form>

        </div>

      )}

    </div>
  )
}

export default App
