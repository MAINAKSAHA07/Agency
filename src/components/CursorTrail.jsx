import { useEffect, useRef } from 'react';

const CursorTrail = () => {
  const containerRef = useRef(null);
  const lastPosition = useRef({ x: 0, y: 0 });
  const lastEmitTime = useRef(0);
  const particlesRef = useRef([]);
  const maxParticles = 30;
  const rafId = useRef(null);

  const getRandomShape = () => {
    const shapes = ['★', '✦', '•', '✤', '◆'];
    return shapes[Math.floor(Math.random() * shapes.length)];
  };

  const getRandomColor = () => {
    const colors = ['#89E5F5', '#FFB685', '#A78BFA', '#FCD34D'];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const calculateVelocity = (x1, y1, x2, y2) => {
    const dx = x1 - x2;
    const dy = y1 - y2;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const createParticle = (x, y) => {
    const particle = document.createElement('div');
    particle.className = 'trail-particle';
    
    const driftX = (Math.random() - 0.5) * 40;
    const driftY = (Math.random() - 0.5) * 40;
    const rotation = Math.random() * 360;
    const size = 8 + Math.random() * 4;
    
    particle.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      font-size: ${size}px;
      color: ${getRandomColor()};
      pointer-events: none;
      z-index: 9997;
      --drift-x: ${driftX}px;
      --drift-y: ${driftY}px;
      --rotation: ${rotation}deg;
    `;
    
    particle.innerHTML = getRandomShape();
    particle.style.filter = 'drop-shadow(0 0 10px currentColor)';
    
    if (containerRef.current) {
      containerRef.current.appendChild(particle);
      particlesRef.current.push(particle);
      
      // Remove oldest particles if over limit
      if (particlesRef.current.length > maxParticles) {
        const oldest = particlesRef.current.shift();
        if (oldest && oldest.parentNode) {
          oldest.parentNode.removeChild(oldest);
        }
      }
      
      // Remove particle after animation
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
        particlesRef.current = particlesRef.current.filter(p => p !== particle);
      }, 900);
    }
  };

  useEffect(() => {
    // Check if user prefers reduced motion or is on mobile
    if (typeof window !== 'undefined') {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
      if ('ontouchstart' in window) {
        return;
      }
    }

    const handleMouseMove = (e) => {
      // Account for body scale (0.8)
      const body = document.body;
      const bodyRect = body.getBoundingClientRect();
      const scale = 0.8;
      
      const bodyLeft = bodyRect.left;
      const bodyTop = bodyRect.top;
      const relativeX = e.clientX - bodyLeft;
      const relativeY = e.clientY - bodyTop;
      
      const adjustedX = bodyLeft + (relativeX / scale);
      const adjustedY = bodyTop + (relativeY / scale);
      
      const now = Date.now();
      const velocity = calculateVelocity(
        adjustedX,
        adjustedY,
        lastPosition.current.x,
        lastPosition.current.y
      );

      let emitRate = 150;
      if (velocity > 5) {
        emitRate = 50;
      } else if (velocity > 2) {
        emitRate = 80;
      }

      if (velocity > 0.5 && now - lastEmitTime.current > emitRate) {
        createParticle(adjustedX, adjustedY);
        lastEmitTime.current = now;
      }

      lastPosition.current = { x: adjustedX, y: adjustedY };
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  return <div ref={containerRef} id="cursor-trail-container" />;
};

export default CursorTrail;

