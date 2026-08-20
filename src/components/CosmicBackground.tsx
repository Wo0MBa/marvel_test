import React, { useEffect, useRef, useState } from 'react';

interface CosmicBackgroundProps {
  threatLevel: number;
  themeColor?: 'emerald' | 'crimson' | 'purple' | 'amber' | 'cyan';
}

export const CosmicBackground: React.FC<CosmicBackgroundProps> = ({
  threatLevel,
  themeColor = 'cyan',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hasCanvasError, setHasCanvasError] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      setHasCanvasError(true);
      return;
    }

    if (!ctx) {
      setHasCanvasError(true);
      return;
    }

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particles array (cosmic sparks, embers, holographic dust)
    const particleCount = 45;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 0.6,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -Math.random() * 0.8 - 0.2, // floating upward like embers
      alpha: Math.random() * 0.7 + 0.2,
      flickerSpeed: Math.random() * 0.03 + 0.01,
    }));

    const getPrimaryRgb = () => {
      switch (themeColor) {
        case 'crimson':
          return '225, 29, 72';
        case 'purple':
          return '168, 85, 247';
        case 'amber':
          return '245, 158, 11';
        case 'emerald':
          return '16, 185, 129';
        case 'cyan':
        default:
          return '6, 182, 212';
      }
    };

    const render = () => {
      ctx!.clearRect(0, 0, width, height);

      const rgb = getPrimaryRgb();

      // Draw subtle glowing ambient gradients
      const radialGrad = ctx!.createRadialGradient(
        width * 0.5,
        height * 0.2,
        20,
        width * 0.5,
        height * 0.5,
        width * 0.7
      );
      radialGrad.addColorStop(0, `rgba(${rgb}, ${0.08 + (threatLevel / 100) * 0.05})`);
      radialGrad.addColorStop(0.6, 'rgba(3, 7, 18, 0.4)');
      radialGrad.addColorStop(1, 'rgba(2, 6, 23, 0.95)');

      ctx!.fillStyle = radialGrad;
      ctx!.fillRect(0, 0, width, height);

      // Render cosmic particles / embers
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy;
        p.x += p.vx;
        p.alpha += Math.sin(Date.now() * p.flickerSpeed) * 0.01;

        if (p.y < 0) {
          p.y = height + 5;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${rgb}, ${Math.max(0.1, Math.min(0.9, p.alpha))})`;
        ctx!.shadowBlur = 8;
        ctx!.shadowColor = `rgba(${rgb}, 0.8)`;
        ctx!.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [threatLevel, themeColor]);

  if (hasCanvasError) {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-b from-slate-950 via-slate-900 to-black" />
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 hud-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute inset-0 scanline-overlay opacity-30 pointer-events-none" />
    </div>
  );
};
