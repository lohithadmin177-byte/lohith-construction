import { useEffect, useRef, useState } from 'react';

export default function GoldenCursor() {
  const wrapperRef = useRef(null);
  const dotRef = useRef(null);
  const glowRef = useRef(null);
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    let rafId = 0;
    let isVisible = false;
    let isHovered = false;
    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };

    const setHoveredClass = (next) => {
      if (isHovered === next) return;
      isHovered = next;
      glowRef.current?.classList.toggle('hovered', next);
      dotRef.current?.classList.toggle('hovered', next);
    };

    const setActiveClass = (next) => {
      glowRef.current?.classList.toggle('active', next);
      dotRef.current?.classList.toggle('active', next);
    };

    const animate = () => {
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        current.x = target.x;
        current.y = target.y;
        if (glowRef.current) {
          glowRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
        }
        rafId = 0;
        return;
      }
      current.x += dx * 0.15;
      current.y += dy * 0.15;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }
      if (isVisible) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const onMouseMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (!isVisible) {
        isVisible = true;
        wrapperRef.current?.classList.add('visible');
      }
      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const onMouseLeave = () => {
      isVisible = false;
      wrapperRef.current?.classList.remove('visible');
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onMouseDown = (e) => {
      setActiveClass(true);
      const ripple = { id: Date.now() + Math.random(), x: e.clientX, y: e.clientY };
      setRipples((prev) => [...prev.slice(-5), ripple]);
    };

    const onMouseUp = () => setActiveClass(false);

    const onMouseOver = (e) => {
      const el = e.target;
      const isInteractive =
        el &&
        (el.tagName === 'A' ||
          el.tagName === 'BUTTON' ||
          el.tagName === 'INPUT' ||
          el.tagName === 'TEXTAREA' ||
          el.getAttribute('role') === 'button' ||
          el.classList.contains('btn') ||
          (el.closest && el.closest('a, button, .btn, [role="button"]')));
      setHoveredClass(Boolean(isInteractive));
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.body.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.body.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (ripples.length === 0) return;
    const timer = setTimeout(() => {
      setRipples((prev) => prev.slice(1));
    }, 600);
    return () => clearTimeout(timer);
  }, [ripples]);

  return (
    <div ref={wrapperRef} className="golden-cursor-wrapper">
      <div ref={glowRef} className="golden-cursor-glow" />
      <div ref={dotRef} className="golden-cursor-dot" />
      {ripples.map((r) => (
        <span
          key={r.id}
          className="golden-cursor-ripple"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </div>
  );
}
