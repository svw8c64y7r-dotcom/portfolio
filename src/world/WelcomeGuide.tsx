import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'cyber_city_visited_v2';

interface WelcomeGuideProps {
  isMobile: boolean;
  onDismiss?: () => void;
  onSwitchTo2D?: () => void;
}

export function WelcomeGuide({ isMobile, onDismiss, onSwitchTo2D }: WelcomeGuideProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem(STORAGE_KEY);
    if (!seen) setVisible(true);
  }, []);

  const dismiss = () => {
    localStorage.setItem(STORAGE_KEY, '1');
    setVisible(false);
    onDismiss?.();
  };

  if (!visible) return null;

  const steps = isMobile
    ? [
        { icon: '🛵', title: 'Left Joystick', desc: 'Ride your scooter along the boulevard & steer' },
        { icon: '👆', title: 'Swipe Screen', desc: 'Drag anywhere on the scene to rotate camera' },
        { icon: '🏛️', title: 'Visit Landmarks', desc: 'Ride near any building — a prompt appears' },
        { icon: '✅', title: 'Tap ENTER', desc: 'Open the building portfolio card' },
      ]
    : [
        { icon: '🛵', title: 'WASD / Arrows', desc: 'Ride the scooter along the sunset boulevard' },
        { icon: '🖱️', title: 'Mouse Drag', desc: 'Click and drag to rotate the camera view' },
        { icon: '🏛️', title: 'Visit Landmarks', desc: 'Pull up beside any building or click it' },
        { icon: '⌨️', title: 'Press E', desc: 'Open the section details & project case studies' },
      ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(10,11,20,0.82)',
        backdropFilter: 'blur(8px)',
        padding: '16px',
      }}
    >
      <div
        style={{
          background: 'rgba(20,22,28,0.98)',
          border: '1px solid rgba(185,161,106,0.3)',
          borderRadius: 20,
          padding: isMobile ? '24px 20px' : '36px 40px',
          maxWidth: 540,
          width: '100%',
          boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
        }}
      >
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🏙️</div>
          <h2
            style={{
              color: '#B9A16A',
              fontFamily: 'monospace',
              fontSize: isMobile ? 18 : 22,
              fontWeight: 700,
              letterSpacing: '0.08em',
              marginBottom: 6,
            }}
          >
            Welcome to Cyber City
          </h2>
          <p style={{ color: '#DDD9D0', fontSize: isMobile ? 13 : 14, lineHeight: 1.5 }}>
            Explore Sri Ragav's portfolio as an interactive 3D city.
            <br />Each building is a section of his professional profile.
          </p>
        </div>

        {/* Controls Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: 10,
            marginBottom: 24,
          }}
        >
          {steps.map((s) => (
            <div
              key={s.title}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
                padding: '12px 14px',
                borderRadius: 12,
                background: 'rgba(185,161,106,0.06)',
                border: '1px solid rgba(185,161,106,0.12)',
              }}
            >
              <span style={{ fontSize: 22, flexShrink: 0 }}>{s.icon}</span>
              <div>
                <div style={{ color: '#F5F3ED', fontSize: 13, fontWeight: 600, marginBottom: 2 }}>
                  {s.title}
                </div>
                <div style={{ color: '#DDD9D0', fontSize: 12, lineHeight: 1.4 }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            onClick={dismiss}
            style={{
              width: '100%',
              padding: '14px 0',
              borderRadius: 12,
              background: '#B9A16A',
              color: '#10110F',
              fontFamily: 'monospace',
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.08em',
              border: 'none',
              cursor: 'pointer',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = '0.88')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = '1')}
          >
            EXPLORE THE 3D CITY →
          </button>

          {onSwitchTo2D && (
            <button
              onClick={() => {
                dismiss();
                onSwitchTo2D();
              }}
              style={{
                width: '100%',
                padding: '12px 0',
                borderRadius: 12,
                background: 'rgba(245,243,237,0.08)',
                color: '#F5F3ED',
                fontFamily: 'monospace',
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.06em',
                border: '1px solid rgba(245,243,237,0.22)',
                cursor: 'pointer',
              }}
            >
              📄 VIEW CLASSIC 2D PORTFOLIO
            </button>
          )}
        </div>

        <p style={{ color: '#DDD9D0', fontSize: 11, textAlign: 'center', marginTop: 12 }}>
          You can switch anytime using the <strong style={{ color: '#F5F3ED' }}>2D View</strong> button at the top-right.
        </p>
      </div>
    </div>
  );
}
