import { useEffect } from 'react';
import Nav from './Nav.jsx';
import { personal, engineerData as data } from '../data.js';

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  });
}

const navLinks = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function EngineerPage({ onSwitch, onHome }) {
  useScrollReveal();

  return (
    <div className="page page-engineer">
      <Nav
        links={navLinks}
        switchLabel="View Researcher Profile"
        onSwitch={onSwitch}
        onHome={onHome}
      />

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-glow" />
          <div className="hero-badge">Available for Opportunities</div>
          <h1 className="hero-name">{personal.name}</h1>
          <div className="hero-role">{data.role}</div>
          <p className="hero-tagline">{data.tagline}</p>
          <div className="hero-actions">
            <a
              href={personal.downloads.resume}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Download Resume
            </a>
            <a href="#projects" className="btn-outline">
              View Projects
            </a>
            <a href="#contact" className="btn-outline">
              Get in Touch
            </a>
          </div>
          <div className="hero-socials">
            <a
              href={personal.links.github}
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              GitHub
            </a>
            <a
              href={personal.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              LinkedIn
            </a>
            <a
              href={personal.links.devto}
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              Dev.to
            </a>
            <a
              href={personal.links.kaggle}
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              Kaggle
            </a>
            <a
              href={personal.links.tableau}
              target="_blank"
              rel="noreferrer"
              className="social-link"
            >
              Tableau
            </a>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Experience */}
      <section id="experience">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Work History</div>
            <h2 className="section-title">Experience</h2>
          </div>
          <div className="exp-list">
            {data.experience.map((exp, i) => (
              <div
                className={`exp-card reveal reveal-d${Math.min(i + 1, 3)}`}
                key={exp.company}
              >
                <div className="exp-header">
                  <div>
                    <div className="exp-role">{exp.role}</div>
                    <div className="exp-company">{exp.company}</div>
                  </div>
                  <div className="exp-meta">
                    <div className="exp-period">{exp.period}</div>
                    <div className="exp-location">{exp.location}</div>
                  </div>
                </div>
                <ul className="exp-points">
                  {exp.points.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Projects */}
      <section id="projects">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Selected Work</div>
            <h2 className="section-title">Projects</h2>
          </div>
          <div className="projects-grid">
            {data.projects.map((proj, i) => (
              <div
                className={`project-card reveal reveal-d${i + 1}`}
                key={proj.name}
              >
                <div className="project-badge">{proj.badge}</div>
                <div className="project-name">{proj.name}</div>
                <div className="project-tech">{proj.tech}</div>
                <p className="project-desc">{proj.description}</p>
                {proj.link && (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View on GitHub →
                  </a>
                )}
              </div>
            ))}
          </div>
          <div className="projects-more">
            <a
              href="https://github.com/fahadabid545?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              View All Projects on GitHub
            </a>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Skills */}
      <section id="skills">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Technical Proficiency</div>
            <h2 className="section-title">Skills</h2>
          </div>
          <div className="skills-list reveal">
            {Object.entries(data.skills).map(([group, tags]) => (
              <div className="skill-row" key={group}>
                <div className="skill-group-name">{group}</div>
                <div className="skill-tags">
                  {tags.map((tag) => (
                    <span className="skill-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Education & Certifications */}
      <section id="education">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Academic Background</div>
            <h2 className="section-title">Education</h2>
          </div>
          <div className="edu-list" style={{ marginBottom: '48px' }}>
            {data.education.map((edu) => (
              <div className="edu-card reveal" key={edu.institution}>
                <div className="edu-header">
                  <div className="edu-degree">{edu.degree}</div>
                  <div className="edu-period">{edu.period}</div>
                </div>
                <div className="edu-institution">
                  {edu.institution}, {edu.location}
                </div>
              </div>
            ))}
          </div>

          <div className="reveal">
            <div className="section-label">Credentials</div>
            <h2 className="section-title">Certifications</h2>
          </div>
          <div className="cert-list reveal">
            {data.certifications.map((cert) => (
              <div className="cert-item" key={cert}>
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Contact */}
      <section id="contact">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Get in Touch</div>
            <h2 className="section-title">Contact</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-card reveal">
              <div className="contact-card-title">Direct Contact</div>
              <a href={`mailto:${personal.email}`}>{personal.email}</a>
              <a href={`tel:${personal.phone}`}>{personal.phone}</a>
              <p style={{ marginTop: '4px', opacity: 0.6 }}>
                {personal.location}
              </p>
            </div>
            <div className="contact-card reveal reveal-d1">
              <div className="contact-card-title">Profiles & Downloads</div>
              <div className="download-set">
                <a
                  href={personal.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href={personal.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a href={personal.links.devto} target="_blank" rel="noreferrer">
                  Dev.to
                </a>
                <a
                  href={personal.downloads.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                  style={{ marginTop: '12px', width: 'fit-content' }}
                >
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>Muhammad Fahad — AI / ML Engineer</p>
          <button className="footer-back" onClick={onSwitch}>
            Switch to Researcher Profile →
          </button>
        </div>
      </footer>
    </div>
  );
}
