
import { useState } from "react";
import "./App.css";

// ASSET PATH HELPER FOR GITHUB PAGES
const asset = (path) =>
  `${import.meta.env.BASE_URL}${path}`;

// PERSONAL DETAILS
const personal = {
  name: "Parth Shah",
  email: "shahparth4735@gmail.com",
  location: "Vadodara, Gujarat, India",

  github: "https://github.com/imparth8",

  linkedin:
    "https://linkedin.com/in/parth-shah-3477ba3a5",

  hackerrank: "",
  leetcode: ""
};

// SKILLS
const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Python",
  "C",
  "C++",
  "PHP",
  "MySQL",
  "Node.js",
  "Express.js",
  "Git & GitHub"
];

// PROJECTS
const projects = [
  {
    title: "QR Code Attendance System",
    description:
      "QR-based attendance management system for students, teachers and administrators.",

    tech: ["PHP", "MySQL", "JavaScript"],

    github:
      "https://github.com/imparth8"
  },

  {
    title: "FreshMart Grocery App",
    description:
      "Full-stack grocery shopping application with products, cart and order management.",

    tech: ["React", "Node.js", "Express", "MySQL"],

    github:
      "https://github.com/imparth8"
  },

  {
    title: "Netflix Clone",
    description:
      "Responsive streaming platform interface inspired by Netflix.",

    tech: ["HTML", "CSS", "JavaScript"],

    github:
      "https://github.com/imparth8",

    live:
      "https://imparth8.github.io/netflix-clone/"
  },

  {
    title: "TextUtils",
    description:
      "React application for text transformation and text utilities.",

    tech: ["React.js", "JavaScript", "CSS"],

    github:
      "https://github.com/imparth8"
  },

  {
    title: "PDF Merger",
    description:
      "Application to combine multiple PDF documents.",

    tech: ["Python", "Flask"],

    github:
      "https://github.com/imparth8"
  },

  {
    title: "Image Compressor",
    description:
      "Image compression tool to reduce image file size.",

    tech: ["Python", "Flask", "Pillow"],

    github:
      "https://github.com/imparth8"
  }
];

// CERTIFICATES
const certificates = [
  {
    title: "Advanced Python Certificate",
    issuer: "Python Programming",
    file: asset(
      "Certificates/Advance%20Python%20Certificate.pdf"
    ),
    type: "PDF"
  },

  {
    title: "Animation Certificate",
    issuer: "Animation Course",
    file: asset(
      "Certificates/Animation%20certificate.jpeg"
    ),
    type: "IMAGE"
  },

  {
    title: "Artificial Intelligence",
    issuer: "Artificial Intelligence Course",
    file: asset(
      "Certificates/Artificial%20Intelligence%20.pdf"
    ),
    type: "PDF"
  },

  {
    title: "Certificate of Achievement",
    issuer: "Professional Certificate",
    file: asset(
      "Certificates/CL-EXC7-LQXVY-8NM-fdf9a.pdf"
    ),
    type: "PDF"
  },

  {
    title: "IBM Design Certificate",
    issuer: "IBM",
    file: asset(
      "Certificates/IBMDesign20260825-8-Is9nhi.pdf"
    ),
    type: "PDF"
  },

  {
    title: "NPTEL Certificate",
    issuer: "NPTEL",
    file: asset(
      "Certificates/NPTL%20certificate.pdf"
    ),
    type: "PDF"
  },

  {
    title: "Prelytix Certificate",
    issuer: "Prelytix",
    file: asset(
      "Certificates/prelytix.pdf"
    ),
    type: "PDF"
  }
];

// CODING PROFILES
const profiles = [
  {
    name: "GitHub",
    username: "imparth8",
    url: personal.github,
    icon: "⌘"
  },

  {
    name: "LinkedIn",
    username: "Parth Shah",
    url: personal.linkedin,
    icon: "in"
  },

  {
    name: "HackerRank",
    username: "Coming Soon",
    url: personal.hackerrank,
    icon: ">_"
  },

  {
    name: "LeetCode",
    username: "Coming Soon",
    url: personal.leetcode,
    icon: "▱"
  }
];

// MAIN APP
function App() {
  const [selectedCertificate, setSelectedCertificate] =
    useState(null);

  // CLOSE CERTIFICATE MODAL
  const closeCertificate = () => {
    setSelectedCertificate(null);
  };

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">

        <a href="#home" className="logo">
          Parth<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#certificates">Certificates</a>
          <a href="#coding">Profiles</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>

      </nav>

      <main>

        {/* HERO SECTION */}
        <section className="hero section" id="home">

          <div className="hero-content">

            <div className="availability">
              <span></span>
              Open to Internship Opportunities
            </div>

            <p className="eyebrow">
              HELLO, I'M
            </p>

            <h1>
              Parth Shah<span>.</span>
            </h1>

            <h2>
              Web Developer &
              <br />
              <span>Full Stack Developer</span>
            </h2>

            <p className="hero-description">
              I'm a BCA student passionate about web
              development, software development and
              building modern, responsive web applications.
              I enjoy learning new technologies and
              developing practical projects.
            </p>

            <div className="hero-buttons">

              <a
                href="#projects"
                className="primary-btn"
              >
                Explore My Work ↗
              </a>

              <a
                href={asset("resume.pdf")}
                className="secondary-btn"
                download="Parth-Shah-Resume.pdf"
              >
                Download Resume ↓
              </a>

            </div>

            <div className="social-links">

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>

            </div>

          </div>

          {/* PROFILE CARD */}
          <div className="hero-visual">

            <div className="profile-card">

              <img
                src={asset("Profile.jpg")}
                alt=""
                className="profile-photo"
                loading="eager"
              />

              <p>Parth Shah</p>

              <h3>
                Building Digital Experiences
              </h3>

              <span>
                Developer • Learner • Creator
              </span>

              <div className="profile-line"></div>

              <div className="profile-bottom">
                <span>Vadodara, India</span>
                <span>BCA Student</span>
              </div>

            </div>

            <div className="floating-tag tag-one">
              &lt; React /&gt;
            </div>

            <div className="floating-tag tag-two">
              {"{ Code }"}
            </div>

          </div>

        </section>

        {/* ABOUT SECTION */}
        <section className="section about" id="about">

          <p className="eyebrow">
            GET TO KNOW ME
          </p>

          <h2 className="section-title">
            About <span>Me</span>
          </h2>

          <p className="about-text">
            I'm Parth Shah, a Bachelor of Computer
            Applications student at Sigma University,
            Vadodara.

            I am interested in web development and
            software development. I enjoy working with
            React.js, JavaScript, Python and databases
            while creating practical projects.

            My goal is to improve my technical skills,
            build real-world applications and gain
            professional software development experience.
          </p>

          <div className="about-stats">

            <div>
              <strong>BCA</strong>
              <span>Education</span>
            </div>

            <div>
              <strong>7</strong>
              <span>Certificates</span>
            </div>

            <div>
              <strong>6</strong>
              <span>Featured Projects</span>
            </div>

          </div>

        </section>

        {/* SKILLS SECTION */}
        <section className="section" id="skills">

          <p className="eyebrow">
            MY TECH STACK
          </p>

          <h2 className="section-title">
            Technical <span>Skills</span>
          </h2>

          <div className="skills-grid">

            {skills.map((skill) => (

              <div
                className="skill-card"
                key={skill}
              >

                <span className="skill-dot"></span>

                <div>
                  <h3>{skill}</h3>
                  <p>Technology</p>
                </div>

              </div>

            ))}

          </div>

        </section>

        {/* PROJECTS SECTION */}
        <section className="section" id="projects">

          <p className="eyebrow">
            WHAT I'VE BUILT
          </p>

          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>

          <div className="projects-grid">

            {projects.map((project, index) => (

              <article
                className="project-card"
                key={project.title}
              >

                <div className="project-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-list">

                  {project.tech.map((tech) => (

                    <span key={tech}>
                      {tech}
                    </span>

                  ))}

                </div>

                <div className="project-links">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>

                  {project.live && (

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo ↗
                    </a>

                  )}

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* EDUCATION SECTION */}
        <section
          className="section education"
          id="education"
        >

          <p className="eyebrow">
            MY JOURNEY
          </p>

          <h2 className="section-title">
            Education <span>& Learning</span>
          </h2>

          <div className="education-card">

            <span>Currently Pursuing</span>

            <h3>
              Bachelor of Computer Applications
            </h3>

            <p>
              Sigma University, Vadodara, Gujarat
            </p>

            <p>
              Currently pursuing BCA with an interest
              in web development and software development.
            </p>

          </div>

        </section>

        {/* CERTIFICATES SECTION */}
        <section
          className="section"
          id="certificates"
        >

          <p className="eyebrow">
            MY ACHIEVEMENTS
          </p>

          <h2 className="section-title">
            Certificates & <span>Achievements</span>
          </h2>

          <p className="section-description">
            Professional courses, training and certificates
            completed during my learning journey.
          </p>

          <div className="certificate-grid">

            {certificates.map((cert) => (

              <div
                className="certificate-card"
                key={cert.title}
              >

                <div className="certificate-pdf-icon">
                  {cert.type === "IMAGE" ? "IMG" : "PDF"}
                </div>

                <h3>{cert.title}</h3>

                <p>{cert.issuer}</p>

                <button
                  type="button"
                  className="certificate-link"
                  onClick={() =>
                    setSelectedCertificate(cert)
                  }
                >
                  View Certificate ↗
                </button>

                <a
                  href={cert.file}
                  download
                  className="certificate-link"
                >
                  Download Certificate ↓
                </a>

              </div>

            ))}

          </div>

        </section>

        {/* CERTIFICATE PREVIEW MODAL */}
        {selectedCertificate && (

          <div
            className="certificate-modal"
            onClick={closeCertificate}
          >

            <div
              className="certificate-modal-content"
              onClick={(e) => e.stopPropagation()}
            >

              <button
                type="button"
                className="modal-close"
                onClick={closeCertificate}
                aria-label="Close certificate preview"
              >
                ✕
              </button>

              <h3>
                {selectedCertificate.title}
              </h3>

              {selectedCertificate.type === "IMAGE" ? (

                <img
                  src={selectedCertificate.file}
                  alt={selectedCertificate.title}
                />

              ) : (

                <iframe
                  src={selectedCertificate.file}
                  title={selectedCertificate.title}
                  width="100%"
                  height="500"
                  style={{ border: "none" }}
                />

              )}

              <a
                href={selectedCertificate.file}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Open Full Certificate ↗
              </a>

            </div>

          </div>

        )}

        {/* CODING PROFILES SECTION */}
        <section
          className="section coding-section"
          id="coding"
        >

          <p className="eyebrow">
            FIND ME ONLINE
          </p>

          <h2 className="section-title">
            Coding <span>Profiles</span>
          </h2>

          <div className="coding-grid">

            {profiles.map((profile) => (

              <a
                className="coding-card"
                href={profile.url || undefined}
                key={profile.name}
                target={profile.url ? "_blank" : undefined}
                rel={profile.url ? "noopener noreferrer" : undefined}
                onClick={(e) => {
                  if (!profile.url) {
                    e.preventDefault();
                  }
                }}
                aria-disabled={!profile.url}
              >

                <div className="coding-icon">
                  {profile.icon}
                </div>

                <div>
                  <h3>{profile.name}</h3>
                  <p>{profile.username}</p>
                </div>

                <span>↗</span>

              </a>

            ))}

          </div>

        </section>

        {/* CONTACT SECTION */}
        <section
          className="section contact"
          id="contact"
        >

          <p className="eyebrow">
            HAVE A PROJECT IN MIND?
          </p>

          <h2 className="section-title">
            Let's Build Something <span>Great.</span>
          </h2>

          <p>
            I'm open to web development internships,
            collaborations and learning opportunities.
          </p>

          <a
            className="primary-btn"
            href={`mailto:${personal.email}`}
          >
            Get In Touch ↗
          </a>

          <div className="contact-links">

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <span>{personal.email}</span>

            <span>{personal.location}</span>

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer>

        <a href="#home" className="logo">
          Parth<span>.</span>
        </a>

        <p>
          Designed & Built by Parth Shah © 2027
        </p>

        <a href="#home">
          Back to Top ↑
        </a>

      </footer>

    </div>
  );
}

export default App;
