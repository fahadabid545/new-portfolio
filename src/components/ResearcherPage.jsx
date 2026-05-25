import { useEffect } from 'react';
import Nav from './Nav.jsx';
import { personal, researcherData as data } from '../data.js';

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
  { href: '#thesis', label: 'Thesis' },
  { href: '#publications', label: 'Publications' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function ResearcherPage({ onSwitch, onHome }) {
  useScrollReveal();

  return (
    <div className="page page-researcher">
      <Nav
        links={navLinks}
        switchLabel="View Engineer Profile"
        onSwitch={onSwitch}
        onHome={onHome}
      />

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-glow" />
          <div className="hero-badge">MS Data Science · NED UET</div>
          <h1 className="hero-name">{personal.name}</h1>
          <div className="hero-role">{data.role}</div>
          <p className="hero-tagline">{data.tagline}</p>
          <div className="hero-interests">
            {data.interests.map((interest) => (
              <span className="interest-tag" key={interest}>
                {interest}
              </span>
            ))}
          </div>
          <div className="hero-actions">
            <a
              href={personal.downloads.academicCV}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Download Academic CV
            </a>
            <a
              href={personal.downloads.thesis}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              Thesis Summary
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
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Thesis */}
      <section id="thesis">
        <div className="container">
          <div className="reveal">
            <div className="section-label">MS Thesis</div>
            <h2 className="section-title">Research</h2>
          </div>
          <div className="thesis-card reveal">
            <div className="thesis-title">{data.thesis.title}</div>
            <div className="thesis-meta">
              {data.thesis.institution} &nbsp;·&nbsp; Supervisor:{' '}
              {data.thesis.supervisor} &nbsp;·&nbsp; {data.thesis.period}
            </div>
            <div className="thesis-sections">
              <div>
                <div className="thesis-block-label">Problem</div>
                <div className="thesis-block-text">{data.thesis.problem}</div>
              </div>
              <div>
                <div className="thesis-block-label">Approach</div>
                <div className="thesis-block-text">{data.thesis.approach}</div>
              </div>
              <div>
                <div className="thesis-block-label">Evaluation</div>
                <div className="thesis-block-text">
                  {data.thesis.evaluation}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Publications */}
      <section id="publications">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Scholarly Work</div>
            <h2 className="section-title">Publications</h2>
          </div>
          {data.publications.map((pub) => (
            <div className="pub-card reveal" key={pub.title}>
              <div className="pub-title">{pub.title}</div>
              <div className="pub-authors">{pub.authors}</div>
              <span className="pub-status">{pub.status}</span>
              <span className="pub-target">
                {pub.target} &mdash; {pub.submission}
              </span>
            </div>
          ))}

          <div style={{ marginTop: '40px' }}>
            <div className="reveal">
              <div className="section-label">Open Source & Artifacts</div>
              <h3
                style={{
                  fontSize: '20px',
                  fontWeight: 600,
                  color: 'var(--text)',
                  marginBottom: '20px',
                }}
              >
                Research Artifacts
              </h3>
            </div>
            <div className="artifacts-list">
              {data.artifacts.map((artifact) => (
                <div className="artifact-card reveal" key={artifact.name}>
                  <div>
                    <div className="artifact-name">{artifact.name}</div>
                    <div className="artifact-desc">
                      {artifact.desc || artifact.description}
                    </div>
                  </div>
                  {artifact.link && (
                    <a
                      href={artifact.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                      style={{ flexShrink: 0 }}
                    >
                      View →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Industry Experience */}
      <section id="experience">
        <div className="container">
          <div className="reveal">
            <div className="section-label">Industry Practice</div>
            <h2 className="section-title">Experience</h2>
          </div>
          <div className="exp-list">
            {data.experience.map((exp, i) => (
              <div
                className={`exp-card reveal reveal-d${i + 1}`}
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

      {/* Education */}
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
                {edu.thesis && (
                  <div className="edu-thesis">Thesis: {edu.thesis}</div>
                )}
                {edu.coursework && (
                  <div className="edu-coursework">
                    {edu.coursework.map((c) => (
                      <span className="edu-course" key={c}>
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="reveal">
            <div className="section-label">Credentials</div>
            <h3
              style={{
                fontSize: '20px',
                fontWeight: 600,
                color: 'var(--text)',
                marginBottom: '20px',
              }}
            >
              Certifications
            </h3>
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
              <div className="contact-card-title">Downloads & Profiles</div>
              <div className="download-set">
                <a
                  href={personal.downloads.academicCV}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                  style={{ width: 'fit-content', marginBottom: '8px' }}
                >
                  Download Academic CV
                </a>
                <a
                  href={personal.downloads.thesis}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                  style={{ width: 'fit-content', marginBottom: '12px' }}
                >
                  Thesis Summary
                </a>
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
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>Muhammad Fahad — ML Researcher · MS Data Science Candidate</p>
          <button className="footer-back" onClick={onSwitch}>
            Switch to Engineer Profile →
          </button>
        </div>
      </footer>
    </div>
  );
}
