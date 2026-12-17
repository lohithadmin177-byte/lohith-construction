import { useEffect, useRef, useState } from 'react';

export default function HeroSection() {
  const videoRef = useRef(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  );
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean(navigator.connection?.saveData);
    if (reducedMotion || saveData) return undefined;

    let started = false;
    let timerId;
    const startVideo = () => {
      if (started) return;
      started = true;
      cleanupTriggers();
      setShouldLoadVideo(true);
    };

    const cleanupTriggers = () => {
      if (timerId) clearTimeout(timerId);
      window.removeEventListener('pointerdown', startVideo);
      window.removeEventListener('scroll', startVideo);
      window.removeEventListener('keydown', startVideo);
    };

    window.addEventListener('pointerdown', startVideo, { passive: true, once: true });
    window.addEventListener('scroll', startVideo, { passive: true, once: true });
    window.addEventListener('keydown', startVideo, { passive: true, once: true });

    const scheduleAfterLoad = () => {
      timerId = window.setTimeout(startVideo, 2200);
    };

    if (document.readyState === 'complete') {
      scheduleAfterLoad();
    } else {
      window.addEventListener('load', scheduleAfterLoad, { once: true });
    }

    return () => {
      cleanupTriggers();
      window.removeEventListener('load', scheduleAfterLoad);
    };
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo) return undefined;
    const videoEl = videoRef.current;
    if (!videoEl) return undefined;

    const onPlaying = () => setVideoPlaying(true);
    videoEl.addEventListener('playing', onPlaying);

    const tryPlay = () => {
      videoEl.play().catch(() => {});
    };

    if (videoEl.readyState >= 2) {
      tryPlay();
    } else {
      videoEl.addEventListener('canplay', tryPlay);
      videoEl.addEventListener('loadedmetadata', tryPlay);
    }

    const onInteract = () => {
      if (videoEl.paused) {
        videoEl.play().then(removeInteractListeners).catch(() => {});
      } else {
        removeInteractListeners();
      }
    };

    function removeInteractListeners() {
      document.removeEventListener('touchstart', onInteract);
      document.removeEventListener('click', onInteract);
    }

    document.addEventListener('touchstart', onInteract, { passive: true });
    document.addEventListener('click', onInteract, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoEl.play().catch(() => {});
          } else {
            videoEl.pause();
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(videoEl);

    return () => {
      videoEl.removeEventListener('playing', onPlaying);
      videoEl.removeEventListener('canplay', tryPlay);
      videoEl.removeEventListener('loadedmetadata', tryPlay);
      removeInteractListeners();
      observer.disconnect();
    };
  }, [shouldLoadVideo, isMobile]);

  const posterSrc = isMobile
    ? '/optimized/videos/hero-mobile-poster.webp'
    : '/optimized/videos/hero-desktop-poster.webp';
  const posterWidth = isMobile ? 540 : 1280;
  const posterHeight = isMobile ? 960 : 720;
  const videoSrc = isMobile ? '/optimized/videos/yes.mp4' : '/optimized/videos/no.mp4';

  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        <div
          className={`hero-media-wrapper hero-video-card ${
            isMobile ? 'hero-video-mobile' : 'hero-video-desktop'
          }`}
        >
          <img
            src={posterSrc}
            alt=""
            aria-hidden="true"
            width={posterWidth}
            height={posterHeight}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className={`hero-video ${isMobile ? 'hero-video-mobile-src' : ''}`}
            style={{ opacity: videoPlaying ? 0 : 1, transition: 'opacity 0.4s ease' }}
          />
          {shouldLoadVideo && (
            <video
              key={videoSrc}
              ref={videoRef}
              className={`hero-video ${isMobile ? 'hero-video-mobile-src' : ''}`}
              poster={posterSrc}
              muted
              playsInline
              loop
              autoPlay
              preload="metadata"
              disableRemotePlayback
              width={posterWidth}
              height={posterHeight}
            >
              <source src={videoSrc} type="video/mp4" />
            </video>
          )}
        </div>

        <div className="hero-legibility-shield" aria-hidden="true" />

        <div className="hero-content">
          <div className="hero-typography">
            <div className="hero-label">✦ ESTABLISHED 2007</div>
            <h1 className="hero-title">LOHITH CONSTRUCTION</h1>
            <p className="hero-subtitle">Chennai’s No.1 Construction Company.</p>
          </div>
          <div className="hero-actions">
            <a href="#connect" className="btn btn-hero-primary">
              Request Estimate
            </a>
            <a href="#portfolio" className="btn btn-hero-secondary">
              VIEW PROJECTS
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
