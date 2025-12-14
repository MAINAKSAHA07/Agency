import { useEffect, useRef } from 'react';

const GlobalBackground = () => {
  const particlesRef = useRef(null);

  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;

    const colors = ['#89E5F5', '#FFB685', '#A78BFA', '#FCD34D', '#FFFFFF', '#5EC4D9'];
    // Responsive particle count
    const isSmallMobile = window.innerWidth < 480;
    const isMobile = window.innerWidth < 768;
    const particleCount = isSmallMobile ? 20 : isMobile ? 30 : 60;

    // Clear any existing particles
    container.innerHTML = '';

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'star-particle';

      // Random properties
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = 2 + Math.random() * 3;
      const left = Math.random() * 100;
      const top = Math.random() * 300; // Cover 300vh
      const delay = Math.random() * 15;
      const duration = 10 + Math.random() * 10;

      particle.style.cssText = `
        --particle-color: ${color};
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

  return (
    <div className="site-background">
      {/* Base Gradient Layer */}
      <div className="bg-gradient-base"></div>
      
      {/* Atmospheric Orbs - Positioned across sections */}
      <div className="bg-orb bg-orb-1"></div>
      <div className="bg-orb bg-orb-2"></div>
      <div className="bg-orb bg-orb-3"></div>
      <div className="bg-orb bg-orb-4"></div>
      <div className="bg-orb bg-orb-5"></div>
      
      {/* Global Grid Pattern */}
      <div className="bg-grid"></div>
      
      {/* Global Particle System */}
      <div ref={particlesRef} className="bg-particles"></div>
    </div>
  );
};

export default GlobalBackground;

