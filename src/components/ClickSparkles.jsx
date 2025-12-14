import { useEffect } from 'react';

const ClickSparkles = () => {
  useEffect(() => {
    // Check if user prefers reduced motion or is on mobile
    if (typeof window !== 'undefined') {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
    }

    const getRandomShape = () => {
      const shapes = ['★', '✦', '•', '✤', '◆', '✧', '✩'];
      return shapes[Math.floor(Math.random() * shapes.length)];
    };

    const getRandomColor = () => {
      const colors = [
        { color: '#89E5F5', weight: 40 },
        { color: '#FFB685', weight: 30 },
        { color: '#A78BFA', weight: 20 },
        { color: '#FCD34D', weight: 10 },
      ];
      const totalWeight = colors.reduce((sum, c) => sum + c.weight, 0);
      let random = Math.random() * totalWeight;
      for (const item of colors) {
        random -= item.weight;
        if (random <= 0) return item.color;
      }
      return colors[0].color;
    };

    const createClickBurst = (x, y) => {
      const container = document.createElement('div');
      container.className = 'click-effect-container';
      container.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        z-index: 9998;
        transform: translate(-50%, -50%);
      `;

      // Ring pulse
      const ring = document.createElement('div');
      ring.className = 'click-ring';
      container.appendChild(ring);

      // Flash effect
      const flash = document.createElement('div');
      flash.className = 'click-flash';
      container.appendChild(flash);

      // Burst particles
      const particleCount = 12 + Math.floor(Math.random() * 5);
      const angleStep = (Math.PI * 2) / particleCount;

      for (let i = 0; i < particleCount; i++) {
        const angle = angleStep * i;
        const distance = 80 + Math.random() * 70;
        const targetX = Math.cos(angle) * distance;
        const targetY = Math.sin(angle) * distance;

        const particle = document.createElement('div');
        particle.className = 'click-particle';
        particle.style.cssText = `
          --target-x: ${targetX}px;
          --target-y: ${targetY}px;
          position: absolute;
          font-size: ${12 + Math.random() * 8}px;
          color: ${getRandomColor()};
          filter: drop-shadow(0 0 8px currentColor);
        `;
        particle.innerHTML = getRandomShape();
        container.appendChild(particle);
      }

      // Starburst lines
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const line = document.createElement('div');
        line.className = 'starburst-line';
        line.style.cssText = `
          position: absolute;
          transform-origin: top center;
          transform: rotate(${angle * (180 / Math.PI)}deg);
          left: 0;
          top: 0;
        `;
        container.appendChild(line);
      }

      document.body.appendChild(container);

      // Remove after animation
      setTimeout(() => {
        if (container.parentNode) {
          container.parentNode.removeChild(container);
        }
      }, 1000);
    };

    const handleClick = (e) => {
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
      
      createClickBurst(adjustedX, adjustedY);
    };

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return null;
};

export default ClickSparkles;

