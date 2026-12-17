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

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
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
      nodes.forEach((other, idx) => {
        if (idx === startIndex) return;
        const dx = other.x - startNode.x;
        const dy = other.y - startNode.y;
        if (Math.sqrt(dx * dx + dy * dy) < 200) candidates.push(other);
      });
      if (candidates.length === 0) return;
      const endNode = candidates[Math.floor(Math.random() * candidates.length)];
      pulses.push({
        startNode,
        endNode,
        progress: 0,
        speed: 0.02 + Math.random() * 0.025,
        color: startNode.isAmber ? 'rgba(245, 158, 11, 0.9)' : 'rgba(255, 255, 255, 0.9)',
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame += 1;
      if (Math.random() < 0.018) spawnPulse();

      const dustParallax = scrollY * 0.1;
      const nodeParallax = scrollY * 0.3;
      const mouseOffsetX = mouseRef.current.x * 0.02;
      const mouseOffsetY = mouseRef.current.y * 0.02;

      ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
      dust.forEach((d) => {
        const dx = Math.sin(frame * d.phaseSpeed + d.phaseX) * d.driftRange;
        const dy = Math.cos(frame * d.phaseSpeed + d.phaseY) * d.driftRange;
        d.x = d.baseX + dx;
        d.y = d.baseY + dy - dustParallax;
        ctx.globalAlpha = d.opacity;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      nodes.forEach((n) => {
        const dx = Math.sin(frame * n.phaseSpeed + n.phaseX) * n.driftRange;
        const dy = Math.cos(frame * n.phaseSpeed + n.phaseY) * n.driftRange;
        n.x = n.baseX + dx + mouseOffsetX;
        n.y = n.baseY + dy - nodeParallax + mouseOffsetY;
        const breath = Math.sin(frame * n.breathSpeed + n.breathPhase) * 0.12;
        n.opacity = Math.max(0.08, n.baseOpacity + breath);
      });

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (Math.sqrt(dx * dx + dy * dy) < 200) {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
        }
      }
      ctx.stroke();

      const enableGlow = window.innerWidth > 768;

      for (let idx = pulses.length - 1; idx >= 0; idx -= 1) {
        const p = pulses[idx];
        p.progress += p.speed;
        if (p.progress >= 1) {
          pulses.splice(idx, 1);
          continue;
        }
        const px = p.startNode.x + (p.endNode.x - p.startNode.x) * p.progress;
        const py = p.startNode.y + (p.endNode.y - p.startNode.y) * p.progress;
        ctx.fillStyle = p.color;
        if (enableGlow) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = p.color;
        }
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fill();
        if (enableGlow) ctx.shadowBlur = 0;
      }

      nodes.forEach((n) => {
        ctx.fillStyle = n.isAmber
          ? `rgba(245, 158, 11, ${n.opacity + 0.1})`
          : `rgba(255, 255, 255, ${n.opacity})`;
        if (n.isAmber && enableGlow) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = 'rgba(245, 158, 11, 0.6)';
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
        ctx.fill();
        if (enableGlow) ctx.shadowBlur = 0;
      });

      const trail = trailRef.current;
      for (let i = trail.length - 1; i >= 0; i -= 1) {
        const t = trail[i];
        t.alpha -= t.decay;
        t.size -= 0.08;
        t.x += t.vx;
        t.y += t.vy;
        if (t.alpha <= 0 || t.size <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(245, 158, 11, ${t.alpha * 0.75})`;
        if (enableGlow) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(245, 158, 11, 0.8)';
        }
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
        ctx.fill();
      }
      if (enableGlow) ctx.shadowBlur = 0;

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
