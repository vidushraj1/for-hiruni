import { useState, useRef } from 'react';

export default function MediaFrame({ memory }) {
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const videoRef = useRef(null);

  if (!memory || memory.type === 'placeholder' || !memory.src) {
    return (
      <div className="xmas-media-placeholder">
        <div className="xmas-placeholder-ring">
          <span className="xmas-placeholder-emoji">{memory?.emoji || '🎄'}</span>
        </div>
        <p className="xmas-placeholder-badge">Memory #{memory?.id} of 7</p>
        <p className="xmas-placeholder-hint">
          Photo / Video Placeholder
          <span>Drop your file in src/assets/christmas/ &amp; update christmasMemories.js</span>
        </p>
      </div>
    );
  }

  if (memory.type === 'video') {
    const toggleMute = (e) => {
      e.stopPropagation();
      const next = !isMuted;
      setIsMuted(next);
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
    };

    const togglePlay = () => {
      const video = videoRef.current;
      if (!video) return;
      if (video.paused) {
        video.play().catch(() => {});
        setIsPaused(false);
      } else {
        video.pause();
        setIsPaused(true);
      }
    };

    return (
      <div className="xmas-media-box" onClick={togglePlay}>
        <video
          ref={videoRef}
          src={memory.src}
          className="xmas-media-el"
          autoPlay
          loop
          muted={isMuted}
          playsInline
        />
        <button
          type="button"
          className="xmas-video-mute-btn"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        >
          {isMuted ? '🔇 Sound' : '🔊 Sound'}
        </button>
        {isPaused && <span className="xmas-video-paused-pill">▶ Tap to play</span>}
      </div>
    );
  }

  return (
    <div className="xmas-media-box">
      <img
        src={memory.src}
        alt={memory.title}
        className="xmas-media-el"
        loading="lazy"
      />
    </div>
  );
}
