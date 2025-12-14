import { useEffect } from 'react';

const HoverEffects = () => {
  useEffect(() => {
    // Check if user prefers reduced motion
    if (typeof window !== 'undefined') {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }
    }

    const createOrbitParticles = (element) => {
      const particleCount = 4;
      const particles = [];

      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'button-hover-particle';
        particle.style.cssText = `
          animation-delay: ${i * 0.5}s;
        `;
        element.style.position = 'relative';
        element.appendChild(particle);
        particles.push(particle);
      }

      return () => {
        particles.forEach(p => {
          if (p.parentNode) {
            p.parentNode.removeChild(p);
          }
        });
      };
    };

    const createLinkSparkle = (e, link) => {
      const sparkle = document.createElement('span');
      sparkle.className = 'link-sparkle';
      sparkle.style.cssText = `
        position: absolute;
        left: ${e.offsetX}px;
        top: ${e.offsetY}px;
        pointer-events: none;
        z-index: 10;
        font-size: 16px;
        color: #89E5F5;
        filter: drop-shadow(0 0 8px currentColor);
      `;
      sparkle.innerHTML = '✦';
      link.style.position = 'relative';
      link.appendChild(sparkle);

      setTimeout(() => {
        if (sparkle.parentNode) {
          sparkle.parentNode.removeChild(sparkle);
        }
      }, 600);
    };

    const handleCardMouseMove = (e, card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Check if near boundary
      const threshold = 20;
      const isNearBoundary =
        x < threshold ||
        x > rect.width - threshold ||
        y < threshold ||
        y > rect.height - threshold;

      if (isNearBoundary && Math.random() > 0.7) {
        const particle = document.createElement('div');
        particle.className = 'card-boundary-particle';
        particle.style.cssText = `
          position: absolute;
          left: ${x}px;
          top: ${y}px;
          width: 4px;
          height: 4px;
          background: #89E5F5;
          border-radius: 50%;
          pointer-events: none;
          box-shadow: 0 0 8px currentColor;
          animation: card-particle-fade 0.8s ease-out forwards;
        `;
        card.appendChild(particle);

        setTimeout(() => {
          if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
          }
        }, 800);
      }
    };

    // Add effects to buttons
    const buttons = document.querySelectorAll('button, .btn-primary, .btn-secondary');
    buttons.forEach((button) => {
      let cleanup;
      button.addEventListener('mouseenter', () => {
        cleanup = createOrbitParticles(button);
      });
      button.addEventListener('mouseleave', () => {
        if (cleanup) cleanup();
      });
    });

    // Add effects to links
    const links = document.querySelectorAll('a:not(.no-sparkle)');
    links.forEach((link) => {
      link.addEventListener('mouseenter', (e) => {
        if (Math.random() > 0.5) {
          createLinkSparkle(e, link);
        }
      });
    });

    // Add effects to cards
    const cards = document.querySelectorAll('.card, [class*="glass"]');
    cards.forEach((card) => {
      let lastEmit = 0;
      card.addEventListener('mousemove', (e) => {
        if (Date.now() - lastEmit > 100) {
          handleCardMouseMove(e, card);
          lastEmit = Date.now();
        }
      });
    });

    return () => {
      // Cleanup is handled by individual event listeners
    };
  }, []);

  return null;
};

export default HoverEffects;

