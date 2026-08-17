import React, { useState, useEffect } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [shouldRender, setShouldRender] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [isWiping, setIsWiping] = useState(false);

  const fullName = 'Adish Jain.';

  useEffect(() => {
    // Check sessionStorage
    const hasVisited = sessionStorage.getItem('adish_portfolio_visited');
    if (hasVisited) {
      if (onComplete) onComplete();
      return;
    }

    setShouldRender(true);

    // Typing effect
    let currentIndex = 0;
    const typeInterval = setInterval(() => {
      if (currentIndex <= fullName.length) {
        setDisplayText(fullName.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typeInterval);

        // Hold, then wipe away
        setTimeout(() => {
          setIsWiping(true);
          sessionStorage.setItem('adish_portfolio_visited', 'true');
          
          setTimeout(() => {
            setShouldRender(false);
            if (onComplete) onComplete();
          }, 600); // match wipe animation transition
        }, 600);
      }
    }, 90);

    return () => clearInterval(typeInterval);
  }, [onComplete]);

  if (!shouldRender) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#1C1917',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'transform 0.6s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.5s ease',
        transform: isWiping ? 'translateY(-100%)' : 'translateY(0)',
        opacity: isWiping ? 0.9 : 1,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            color: '#C9A227',
            fontSize: '0.875rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '1rem',
            opacity: 0.8,
            fontFamily: 'Space Grotesk, sans-serif'
          }}
        >
          ✦ Portfolio
        </div>
        <h1
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 700,
            color: '#F3ECE0',
            letterSpacing: '-0.02em',
            minHeight: '5.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {displayText}
          <span
            style={{
              display: 'inline-block',
              width: '3px',
              height: '1em',
              backgroundColor: '#C9A227',
              marginLeft: '6px',
              animation: 'blink 0.8s infinite',
            }}
          />
        </h1>
      </div>
      
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
