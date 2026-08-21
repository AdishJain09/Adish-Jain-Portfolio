import React, { useEffect, useRef, useState } from 'react';

export default function HeroCharacterVideo() {
  const videoRef = useRef(null);
  const [timelineState, setTimelineState] = useState({
    blur: 0,
    opacity: 1,
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Ensure playback starts smoothly
    video.play().catch((err) => {
      console.log('Autoplay prevented or paused:', err);
    });

    let animationFrameId;

    const syncTimeline = () => {
      if (video && video.duration) {
        const currentTime = video.currentTime % video.duration;
        const duration = video.duration || 8;
        const progress = currentTime / duration;

        // Synchronized name dissolve timeline matching character gaze
        // 0s - 1.5s: visible
        // 1.5s - 2.6s: gaze shifts, name dissolves & blurs
        // 2.6s - 6.2s: hidden while typing
        // 6.2s - 7.3s: gaze lifts, name materializes back
        let blurVal = 0;
        let opacityVal = 1;

        const timeInMs = currentTime * 1000;
        if (timeInMs >= 1500 && timeInMs < 2600) {
          const p = (timeInMs - 1500) / 1100;
          blurVal = p * 12;
          opacityVal = 1 - p;
        } else if (timeInMs >= 2600 && timeInMs < 6200) {
          blurVal = 12;
          opacityVal = 0;
        } else if (timeInMs >= 6200 && timeInMs < 7300) {
          const p = (timeInMs - 6200) / 1100;
          blurVal = (1 - p) * 12;
          opacityVal = p;
        } else if (timeInMs >= 7300) {
          blurVal = 0;
          opacityVal = 1;
        }

        setTimelineState({
          blur: blurVal,
          opacity: opacityVal,
        });
      }

      animationFrameId = requestAnimationFrame(syncTimeline);
    };

    animationFrameId = requestAnimationFrame(syncTimeline);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: '#1C1917',
      }}
    >
      {/* User Provided Background Video */}
      <video
        ref={videoRef}
        poster="/hero_poster.png"
        autoPlay
        loop
        muted
        playsInline
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      >
        <source src="/Generate_a_seamless_looping_ (1).mp4" type="video/mp4" />
        <source src="/hero_video.mp4" type="video/mp4" />
      </video>

      {/* Synchronized On-screen Floating Name Tag Overlay */}
      <div
        style={{
          position: 'absolute',
          bottom: '22%',
          right: '12%',
          padding: '0.6rem 1.2rem',
          backgroundColor: 'rgba(38, 34, 32, 0.75)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(201, 162, 39, 0.4)',
          borderRadius: '9999px',
          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.5), 0 0 15px rgba(201, 162, 39, 0.2)',
          opacity: timelineState.opacity,
          filter: `blur(${timelineState.blur}px)`,
          transition: 'filter 0.1s linear, opacity 0.1s linear',
          pointerEvents: 'none',
          zIndex: 3,
        }}
      >
        <div
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '0.8125rem',
            fontWeight: 700,
            color: '#F3ECE0',
            letterSpacing: '0.05em',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span style={{ color: '#C9A227', fontSize: '0.75rem' }}>● REC</span>
          <span>ADISH JAIN</span>
        </div>
      </div>

      {/* Soft Vignette overlay so full video remains visible edge to edge */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 70% 50%, rgba(28, 25, 23, 0.1) 0%, rgba(28, 25, 23, 0.5) 100%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* Lower gradient overlay to hide video watermark/logo */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '240px',
          background: 'linear-gradient(to top, #1C1917 0%, rgba(28, 25, 23, 0.98) 45%, rgba(28, 25, 23, 0.6) 75%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
    </div>
  );
}
