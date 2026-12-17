import { useEffect, useRef, useState } from 'react';

export default function GoldenCursor() {
  const dotRef = useRef(null);
  const glowRef = useRef(null);
  const visibleRef = useRef(false);
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    let rafId;
    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };

    const onMouseMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const onMouseDown = (e) => {
      setActive(true);
      const ripple = { id: Date.now() + Math.random(), x: e.clientX, y: e.clientY };
      setRipples((prev) => [...prev.slice(-5), ripple]);
    };

    const onMouseUp = () => setActive(false);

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
      setHovered(Boolean(isInteractive));
    };

    const animate = () => {
      current.x += (target.x - current.x) * 0.15;
      current.y += (target.y - current.y) * 0.15;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.body.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', onMouseOver);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.body.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(rafId);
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
    <div className={`golden-cursor-wrapper ${visible ? 'visible' : ''}`}>
      <div
        ref={glowRef}
        className={`golden-cursor-glow ${hovered ? 'hovered' : ''} ${active ? 'active' : ''}`}
      />
      <div
        ref={dotRef}
        className={`golden-cursor-dot ${hovered ? 'hovered' : ''} ${active ? 'active' : ''}`}
      />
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
