import { useEffect, useRef } from 'react';

const ServicesParticleSystem = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const colors = ['#89E5F5', '#FFB685', '#A78BFA', '#FCD34D', '#FFFFFF'];
    // Responsive particle count
    const isMobile = window.innerWidth < 768;
    const isSmallMobile = window.innerWidth < 480;
    const particleCount = isSmallMobile ? 10 : isMobile ? 20 : 40;

    // Clear any existing particles
    container.innerHTML = '';

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'service-star';

      // Random properties
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = 2 + Math.random() * 3;
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const delay = Math.random() * 15;
      const duration = 10 + Math.random() * 10;

      particle.style.cssText = `
        --star-color: ${color};
        --delay: ${delay}s;
        left: ${left}%;
        top: ${top}%;
        width: ${size}px;
        height: ${size}px;
        animation-duration: ${duration}s;
      `;

      container.appendChild(particle);
    }

    // Cleanup function
    return () => {
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return <div ref={containerRef} className="services-particles" id="services-particles" />;
};

export default ServicesParticleSystem;

