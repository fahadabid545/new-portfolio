import { useEffect, useRef, useState } from 'react';
import { personal } from '../data.js';

const roles = [
  'AI/ML Engineer',
  'ML Researcher',
  'RAG Specialist',
  'NLP Engineer',
  'LLM Systems Builder',
];

export default function PersonaGate({ onSelect }) {
  const canvasRef = useRef(null);
  const [fading, setFading] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [roleVisible, setRoleVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleVisible(false);
      setTimeout(() => {
        setRoleIdx((i) => (i + 1) % roles.length);
        setRoleVisible(true);
      }, 300);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const dots = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.5 + 0.5,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.fill();
      });
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(255,255,255,${0.04 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleSelect = (persona) => {
    setFading(true);
    setTimeout(() => onSelect(persona), 380);
  };

  return (
    <div className={`gate${fading ? ' fading' : ''}`}>
      <canvas ref={canvasRef} className="gate-canvas" />
      <div className="gate-content">
        <div className="gate-name">Muhammad Fahad</div>
        <div
          className="gate-role"
          style={{
            opacity: roleVisible ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
        >
          {roles[roleIdx]}
        </div>
        <div className="gate-location">Karachi, Pakistan</div>

        <div className="gate-status-row">
          <div className="gate-status-item">
            <span className="gate-status-dot engineer-dot" />
            AI Engineer at Arpatech
          </div>
          <div className="gate-status-sep">·</div>
          <div className="gate-status-item">
            <span className="gate-status-dot researcher-dot" />
            MS Thesis In Progress
          </div>
        </div>

        <div className="gate-prompt">Select a profile to explore</div>

        <div className="gate-cards">
          <div
            className="gate-card engineer"
            onClick={() => handleSelect('engineer')}
          >
            <div className="gate-card-role">Production AI</div>
            <div className="gate-card-title">The Engineer</div>
            <div className="gate-card-tags">
              <div className="gate-card-tag">
                AI/ML Engineer — 2+ years in production
              </div>
              <div className="gate-card-tag">LLMs · RAG · NLP Systems</div>
              <div className="gate-card-tag">MLOps · FastAPI · Azure</div>
              <div className="gate-card-tag">Arpatech · Avennex</div>
            </div>
            <div className="gate-card-cta">Enter as Engineer →</div>
          </div>

          <div
            className="gate-card researcher"
            onClick={() => handleSelect('researcher')}
          >
            <div className="gate-card-role">Academic Research</div>
            <div className="gate-card-title">The Researcher</div>
            <div className="gate-card-tags">
              <div className="gate-card-tag">MS Data Science — NED UET</div>
              <div className="gate-card-tag">
                Hallucination Mitigation · RAG Evaluation
              </div>
              <div className="gate-card-tag">
                HDBSCAN · BERTScore · FActScore
              </div>
              <div className="gate-card-tag">
                Thesis: Recursive Digestion Framework
              </div>
            </div>
            <div className="gate-card-cta">Enter as Researcher →</div>
          </div>
        </div>

        <div className="gate-socials">
          <a
            href={personal.links.github}
            target="_blank"
            rel="noreferrer"
            className="gate-social"
          >
            GitHub
          </a>
          <a
            href={personal.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="gate-social"
          >
            LinkedIn
          </a>
          <a
            href={personal.links.devto}
            target="_blank"
            rel="noreferrer"
            className="gate-social"
          >
            Dev.to
          </a>
          <a
            href={personal.links.kaggle}
            target="_blank"
            rel="noreferrer"
            className="gate-social"
          >
            Kaggle
          </a>
        </div>
      </div>
    </div>
  );
}
