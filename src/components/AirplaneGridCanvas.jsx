import { useEffect, useRef } from 'react';

export default function AirplaneGridCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, rawX: 0, rawY: 0 });
  const trailRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    let scrollY = window.scrollY;
    let frame = 0;
    let isMobileView = window.innerWidth <= 768;
    let enableGlow = !isMobileView;
    let lastDrawTime = 0;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      isMobileView = window.innerWidth <= 768;
      enableGlow = !isMobileView;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleMouseMove = (e) => {
      mouseRef.current.rawX = e.clientX;
      mouseRef.current.rawY = e.clientY;
      mouseRef.current.x = e.clientX - window.innerWidth / 2;
      mouseRef.current.y = e.clientY - window.innerHeight / 2;

      if (reducedMotion) return;
      if (trailRef.current.length > 40) {
        trailRef.current.splice(0, trailRef.current.length - 40);
      }
      for (let i = 0; i < 2; i += 1) {
        trailRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          alpha: 1,
          size: 4 + Math.random() * 5,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          decay: 0.015 + Math.random() * 0.015,
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const nodes = [];
    for (let i = 0; i < 60; i += 1) {
      nodes.push({
        baseX: Math.random() * (window.innerWidth + 200) - 100,
        baseY: Math.random() * (window.innerHeight + 1000) - 100,
        x: 0,
        y: 0,
        size: 1.2 + Math.random() * 1,
        isAmber: Math.random() < 0.2,
        phaseX: Math.random() * Math.PI * 2,
        phaseY: Math.random() * Math.PI * 2,
        phaseSpeed: 0.005 + Math.random() * 0.01,
        driftRange: 30 + Math.random() * 30,
        breathPhase: Math.random() * Math.PI * 2,
        breathSpeed: 0.01 + Math.random() * 0.015,
        baseOpacity: 0.45 + Math.random() * 0.25,
        opacity: 0,
      });
    }

    const dust = [];
    for (let i = 0; i < 120; i += 1) {
      dust.push({
        baseX: Math.random() * (window.innerWidth + 200) - 100,
        baseY: Math.random() * (window.innerHeight + 1500) - 100,
        x: 0,
        y: 0,
        size: 0.6 + Math.random() * 0.6,
        phaseX: Math.random() * Math.PI * 2,
        phaseY: Math.random() * Math.PI * 2,
        phaseSpeed: 0.002 + Math.random() * 0.004,
        driftRange: 15 + Math.random() * 15,
        opacity: 0.15 + Math.random() * 0.15,
      });
    }

    const pulses = [];
    const spawnPulse = () => {
      if (pulses.length >= 6) return;
      const startIndex = Math.floor(Math.random() * nodes.length);
      const startNode = nodes[startIndex];
      const candidates = [];
      for (let idx = 0; idx < nodes.length; idx += 1) {
        if (idx === startIndex) continue;
        const other = nodes[idx];
        const dx = other.x - startNode.x;
        const dy = other.y - startNode.y;
        if (dx * dx + dy * dy < 40000) candidates.push(other);
      }
      if (candidates.length === 0) return;
      const endNode = candidates[Math.floor(Math.random() * candidates.length)];
      pulses.push({
        startNode,
        endNode,
        progress: 0,
        speed: 0.02 + Math.random() * 0.025,
        isAmber: startNode.isAmber,
        color: startNode.isAmber ? 'rgba(212, 175, 55, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        glowColor: startNode.isAmber ? 'rgba(212, 175, 55, 0.22)' : 'rgba(255, 255, 255, 0.2)',
      });
    };

    const draw = (now = performance.now()) => {
      if (isMobileView && !reducedMotion && lastDrawTime && now - lastDrawTime < 30) {
        if (!document.hidden) {
          rafId = requestAnimationFrame(draw);
        }
        return;
      }
      const step = isMobileView ? 2 : 1;
      lastDrawTime = now;

      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);
      frame += step;
      if (Math.random() < (isMobileView ? 0.036 : 0.018)) spawnPulse();

      const dustParallax = scrollY * 0.1;
      const nodeParallax = scrollY * 0.3;
      const mouseOffsetX = mouseRef.current.x * 0.02;
      const mouseOffsetY = mouseRef.current.y * 0.02;

      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.beginPath();
      for (let i = 0; i < dust.length; i += 1) {
        const d = dust[i];
        const dx = Math.sin(frame * d.phaseSpeed + d.phaseX) * d.driftRange;
        const dy = Math.cos(frame * d.phaseSpeed + d.phaseY) * d.driftRange;
        d.x = d.baseX + dx;
        d.y = d.baseY + dy - dustParallax;
        if (d.y < -10 || d.y > ch + 10) continue;
        ctx.moveTo(d.x + d.size, d.y);
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
      }
      ctx.fill();

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const dx = Math.sin(frame * n.phaseSpeed + n.phaseX) * n.driftRange;
        const dy = Math.cos(frame * n.phaseSpeed + n.phaseY) * n.driftRange;
        n.x = n.baseX + dx + mouseOffsetX;
        n.y = n.baseY + dy - nodeParallax + mouseOffsetY;
        const breath = Math.sin(frame * n.breathSpeed + n.breathPhase) * 0.12;
        n.opacity = Math.max(0.08, n.baseOpacity + breath);
      }

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (a.y < -220 || a.y > ch + 220) continue;
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          if (dx > 200 || dx < -200) continue;
          const dy = a.y - b.y;
          if (dy > 200 || dy < -200) continue;
          if (dx * dx + dy * dy < 40000) {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
        }
      }
      ctx.stroke();

      for (let idx = pulses.length - 1; idx >= 0; idx -= 1) {
        const p = pulses[idx];
        p.progress += p.speed * step;
        if (p.progress >= 1) {
          pulses.splice(idx, 1);
          continue;
        }
        const px = p.startNode.x + (p.endNode.x - p.startNode.x) * p.progress;
        const py = p.startNode.y + (p.endNode.y - p.startNode.y) * p.progress;
        if (py < -20 || py > ch + 20) continue;
        if (enableGlow) {
          ctx.fillStyle = p.glowColor;
          ctx.beginPath();
          ctx.arc(px, py, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (n.y < -20 || n.y > ch + 20) continue;
        if (n.isAmber && enableGlow) {
          ctx.fillStyle = `rgba(212, 175, 55, ${(n.opacity + 0.1) * 0.28})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.size * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = n.isAmber
          ? `rgba(212, 175, 55, ${n.opacity + 0.1})`
          : `rgba(255, 255, 255, ${n.opacity})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
        ctx.fill();
      }

      const trail = trailRef.current;
      for (let i = trail.length - 1; i >= 0; i -= 1) {
        const t = trail[i];
        t.alpha -= t.decay * step;
        t.size -= 0.08 * step;
        t.x += t.vx * step;
        t.y += t.vy * step;
        if (t.alpha <= 0 || t.size <= 0) {
          trail.splice(i, 1);
          continue;
        }
        if (enableGlow) {
          ctx.fillStyle = `rgba(212, 175, 55, ${t.alpha * 0.2})`;
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.size * 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(212, 175, 55, ${t.alpha * 0.75})`;
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion && !document.hidden) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const handleVisibility = () => {
      if (!document.hidden && !reducedMotion) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(draw);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="airplane-grid-canvas" />;
}
