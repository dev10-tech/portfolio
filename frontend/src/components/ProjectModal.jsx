import React from 'react';
import { X, ExternalLink, Code2, CheckCircle2, Layers } from 'lucide-react';

export default function ProjectModal({ project, onClose, playSound }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(5, 6, 9, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem'
      }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-2xl p-8 relative overflow-hidden"
        style={{
          width: '100%',
          maxWidth: '720px',
          background: 'rgba(17, 20, 28, 0.95)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: '24px',
          padding: '2.5rem',
          position: 'relative',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.8)',
          animation: 'fadeInModal 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => {
            if (playSound) playSound();
            onClose();
          }}
          className="absolute top-6 right-6 p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '50%',
            color: '#a0a6b5',
            padding: '0.5rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-label="Close Modal"
        >
          <X size={20} />
        </button>

        {/* Project Header */}
        <div style={{ marginBottom: '1.5rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: 'var(--accent-cyan)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase'
            }}
          >
            Project #{project.id.toString().padStart(2, '0')} // Case Study
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.2rem',
              fontWeight: 700,
              color: '#ffffff',
              marginTop: '0.4rem',
              letterSpacing: '-0.02em'
            }}
          >
            {project.title}
          </h2>
          <p
            style={{
              color: '#9aa0ad',
              fontSize: '1.05rem',
              lineHeight: 1.6,
              marginTop: '0.6rem',
              fontWeight: 300
            }}
          >
            {project.description}
          </p>
        </div>

        {/* Key Features */}
        <div style={{ marginBottom: '2rem' }}>
          <h4
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <CheckCircle2 size={16} color="var(--accent-cyan)" />
            Engineered Capabilities
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {project.features &&
              project.features.map((feat, idx) => (
                <li
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    fontSize: '0.92rem',
                    color: '#c2c8d4',
                    marginBottom: '0.6rem',
                    lineHeight: 1.5
                  }}
                >
                  <span style={{ color: 'var(--accent-cyan)', marginTop: '2px' }}>▹</span>
                  <span>{feat}</span>
                </li>
              ))}
          </ul>
        </div>

        {/* Tech Stack Pills */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h4
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              color: '#ffffff',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <Layers size={16} color="var(--accent-cyan)" />
            Core Technologies
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {project.tech &&
              project.tech.map((t, idx) => (
                <span
                  key={idx}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    padding: '0.35rem 0.8rem',
                    borderRadius: '8px',
                    background: 'rgba(82, 229, 255, 0.08)',
                    border: '1px solid rgba(82, 229, 255, 0.25)',
                    color: 'var(--accent-cyan)'
                  }}
                >
                  {t}
                </span>
              ))}
          </div>
        </div>

        {/* Actions */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '1rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '1.5rem'
          }}
        >
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (playSound) playSound();
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.7rem 1.4rem',
                borderRadius: '9999px',
                background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                border: '1px solid rgba(168, 85, 247, 0.4)',
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '0.88rem',
                fontWeight: 600,
                fontFamily: 'var(--font-mono)',
                transition: 'transform 0.2s ease'
              }}
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          )}
          <a
            href={project.repoUrl || 'https://github.com/dev10-tech'}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.7rem 1.4rem',
              borderRadius: '9999px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#ffffff',
              textDecoration: 'none',
              fontSize: '0.88rem',
              fontFamily: 'var(--font-mono)',
              transition: 'background 0.2s ease'
            }}
          >
            <Code2 size={16} />
            View Repository
          </a>
          <button
            onClick={() => {
              if (playSound) playSound();
              onClose();
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.7rem 1.4rem',
              borderRadius: '9999px',
              background: 'var(--accent-cyan)',
              border: 'none',
              color: '#090a0e',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: '0.88rem',
              fontFamily: 'var(--font-mono)'
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
