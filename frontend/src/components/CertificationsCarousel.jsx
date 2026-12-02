import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X, Award } from 'lucide-react';

export default function CertificationsCarousel({ certifications, playSound }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCert, setSelectedCert] = useState(null);

  const total = certifications.length;

  const getOffset = (index) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleSelect = (index) => {
    if (playSound) playSound(780);
    setActiveIndex((index + total) % total);
  };

  return (
    <div>
      {/* 3D Coverflow Stage */}
      <div
        style={{
          position: 'relative',
          height: '470px',
          width: '100%',
          perspective: '1200px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {certifications.map((cert, idx) => {
          const offset = getOffset(idx);
          const isCenter = offset === 0;
          const isAdjacent = Math.abs(offset) === 1;

          const translateX =
            offset === 0
              ? '-50%'
              : offset < 0
                ? `calc(-50% - ${Math.min(Math.abs(offset), 2) * 310}px)`
                : `calc(-50% + ${Math.min(Math.abs(offset), 2) * 310}px)`;

          const scale = isCenter ? 1 : isAdjacent ? 0.84 : 0.68;
          const rotateY = offset === 0 ? 0 : offset < 0 ? 14 : -14;
          const opacity = isCenter ? 1 : isAdjacent ? 0.42 : 0;
          const blur = isCenter ? 'none' : 'blur(1.5px)';
          const zIndex = isCenter ? 30 : isAdjacent ? 20 : 10;

          return (
            <div
              key={idx}
              onClick={() => {
                if (!isCenter && isAdjacent) {
                  handleSelect(idx);
                }
              }}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 'min(430px, 86vw)',
                transform: `translate(${translateX}, -50%) scale(${scale}) rotateY(${rotateY}deg)`,
                opacity,
                filter: blur,
                zIndex,
                pointerEvents: isCenter || isAdjacent ? 'auto' : 'none',
                cursor: isAdjacent ? 'pointer' : 'default',
                transition:
                  'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease, filter 0.45s ease',
                background: 'rgba(13, 17, 27, 0.92)',
                border: isCenter
                  ? '1px solid rgba(129, 140, 248, 0.45)'
                  : '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: isCenter
                  ? '0 25px 60px rgba(0, 0, 0, 0.75), 0 0 40px rgba(99, 102, 241, 0.16)'
                  : '0 15px 35px rgba(0, 0, 0, 0.5)'
              }}
            >
              {/* Certificate Image Frame */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '235px',
                  background: '#f8fafc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  padding: '0.5rem'
                }}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block'
                  }}
                />
                {/* Year Badge */}
                <span
                  style={{
                    position: 'absolute',
                    top: '0.75rem',
                    right: '0.75rem',
                    background: 'rgba(13, 17, 27, 0.88)',
                    color: '#f8fafc',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '0.25rem 0.7rem',
                    borderRadius: '9999px',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  {cert.year}
                </span>
              </div>

              {/* Certificate Info */}
              <div style={{ padding: '1.4rem 1.6rem 1.6rem' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#818cf8',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '0.35rem'
                  }}
                >
                  {cert.issuer}
                </span>

                <h4
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1.22rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    marginBottom: '0.45rem',
                    lineHeight: 1.3
                  }}
                >
                  {cert.title}
                </h4>

                <p
                  style={{
                    color: '#94a3b8',
                    fontSize: '0.88rem',
                    lineHeight: 1.5,
                    marginBottom: '1.15rem'
                  }}
                >
                  {cert.details}
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (playSound) playSound(920);
                    setSelectedCert(cert);
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.6rem 1.15rem',
                    borderRadius: '9999px',
                    background: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    color: '#f8fafc',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(99, 102, 241, 0.2)';
                    e.currentTarget.style.borderColor = 'rgba(129, 140, 248, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
                  }}
                >
                  <span>View Certificate</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Carousel Controls */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.2rem',
          marginTop: '1.25rem'
        }}
      >
        <button
          type="button"
          onClick={() => handleSelect(activeIndex - 1)}
          aria-label="Previous Certificate"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(13, 17, 27, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            color: '#f8fafc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <ChevronLeft size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {certifications.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelect(idx)}
              aria-label={`Select certificate ${idx + 1}`}
              style={{
                width: idx === activeIndex ? '24px' : '8px',
                height: '8px',
                borderRadius: '9999px',
                border: 'none',
                background: idx === activeIndex ? '#818cf8' : 'rgba(255, 255, 255, 0.2)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => handleSelect(activeIndex + 1)}
          aria-label="Next Certificate"
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(13, 17, 27, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            color: '#f8fafc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            backgroundColor: 'rgba(5, 6, 9, 0.88)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '860px',
              background: 'rgba(17, 20, 28, 0.96)',
              border: '1px solid rgba(129, 140, 248, 0.28)',
              borderRadius: '24px',
              padding: '1.75rem',
              position: 'relative',
              boxShadow: '0 25px 65px rgba(0, 0, 0, 0.85)'
            }}
          >
            <button
              type="button"
              onClick={() => {
                if (playSound) playSound(500);
                setSelectedCert(null);
              }}
              aria-label="Close Certificate Modal"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                borderRadius: '50%',
                color: '#f8fafc',
                padding: '0.5rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem', paddingRight: '3rem' }}>
              <Award size={20} color="#818cf8" />
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: '#818cf8',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    display: 'block'
                  }}
                >
                  {selectedCert.issuer} • {selectedCert.year}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    color: '#ffffff'
                  }}
                >
                  {selectedCert.title}
                </h3>
              </div>
            </div>

            <div
              style={{
                background: '#ffffff',
                borderRadius: '14px',
                padding: '0.5rem',
                maxHeight: '70vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}
            >
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                style={{
                  width: '100%',
                  maxHeight: '66vh',
                  objectFit: 'contain',
                  display: 'block'
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
