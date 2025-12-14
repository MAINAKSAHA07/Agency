import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';

const Hero = () => {
  const panelRef = useRef(null);
  const fairyRef = useRef(null);

  useEffect(() => {
    // 3D tilt effect on mouse move
    const handleMouseMove = (e) => {
      if (!panelRef.current) return;
      
      const rect = panelRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      
      panelRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
      if (panelRef.current) {
        panelRef.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
      }
    };

    // Fairy mouse follow effect
    const handleFairyMouseMove = (e) => {
      if (!fairyRef.current) return;
      
      const mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
      const mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
      
      let currentX = parseFloat(fairyRef.current.style.getPropertyValue('--mouse-x') || '0');
      let currentY = parseFloat(fairyRef.current.style.getPropertyValue('--mouse-y') || '0');
      
      currentX += (mouseX - currentX) * 0.05;
      currentY += (mouseY - currentY) * 0.05;
      
      fairyRef.current.style.setProperty('--mouse-x', `${currentX}px`);
      fairyRef.current.style.setProperty('--mouse-y', `${currentY}px`);
    };

    if (panelRef.current) {
      panelRef.current.addEventListener('mousemove', handleMouseMove);
      panelRef.current.addEventListener('mouseleave', handleMouseLeave);
    }

    if (fairyRef.current) {
      document.addEventListener('mousemove', handleFairyMouseMove);
    }

    return () => {
      if (panelRef.current) {
        panelRef.current.removeEventListener('mousemove', handleMouseMove);
        panelRef.current.removeEventListener('mouseleave', handleMouseLeave);
      }
      document.removeEventListener('mousemove', handleFairyMouseMove);
    };
  }, []);

  // Generate floating particles with fairy colors
  const particles = Array.from({ length: 30 }, (_, i) => {
    const colors = ['#89E5F5', '#FFFFFF', '#FFB685', '#FCD34D', '#5EC4D9'];
    const weights = [0.40, 0.25, 0.20, 0.10, 0.05];
    let random = Math.random();
    let cumulative = 0;
    let color = colors[0];
    
    for (let j = 0; j < colors.length; j++) {
      cumulative += weights[j];
      if (random <= cumulative) {
        color = colors[j];
        break;
      }
    }
    
    return {
      id: i,
      size: 2 + Math.random() * 4,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: 15 + Math.random() * 10,
      delay: Math.random() * 5,
      color: color,
    };
  });

  return (
    <section id="home" className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden hero-section-fairy z-[1]">
      {/* Cosmic Fairy Image - Dual Layer */}
      {/* Background Fairy (Subtle) */}
      <motion.img
        src="/cosmic-fairy.png"
        alt=""
        className="cosmic-fairy-bg"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
      
      {/* Main Fairy (Prominent) - Left Side */}
      <motion.img
        ref={fairyRef}
        src="/cosmic-fairy.png"
        alt="Cosmic Fairy Character"
        className="cosmic-fairy-main"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 0.95, x: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
      />

      {/* Background removed - using global background system */}

      {/* Content */}
      <div className="relative z-5 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20 w-full">
        <div className="flex flex-col items-center text-center">
          {/* Enhanced Hero Glass Panel */}
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, scale: 0.95, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="hero-glass-panel-fairy relative"
          >
            {/* Corner Accents */}
            {[
              { top: '20px', left: '20px', transform: 'rotate(0deg)' },
              { top: '20px', right: '20px', transform: 'rotate(90deg)' },
              { bottom: '20px', left: '20px', transform: 'rotate(-90deg)' },
              { bottom: '20px', right: '20px', transform: 'rotate(180deg)' },
            ].map((pos, i) => (
              <div
                key={i}
                className="absolute hero-corner-accent-fairy"
                style={pos}
              />
            ))}

            {/* Edge Highlight */}
            <div className="absolute top-0 left-[10%] right-[10%] h-[2px] hero-edge-highlight-fairy" />

            {/* Orbital Particles */}
            {Array.from({ length: 6 }).map((_, i) => {
              const angle = (i / 6) * Math.PI * 2;
              const radius = 100;
              const colors = ['#89E5F5', '#FFB685', '#FCD34D'];
              return (
                <motion.div
                  key={i}
                  className="absolute hero-orbital-particle-fairy"
                  style={{
                    left: '50%',
                    top: '50%',
                    width: '12px',
                    height: '12px',
                    backgroundColor: colors[i % colors.length],
                    boxShadow: `0 0 15px ${colors[i % colors.length]}`,
                  }}
                  animate={{
                    x: [Math.cos(angle) * radius, Math.cos(angle + Math.PI * 2) * radius],
                    y: [Math.sin(angle) * radius, Math.sin(angle + Math.PI * 2) * radius],
                  }}
                  transition={{
                    duration: 20 + i * 2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              );
            })}

            {/* Content */}
            <div className="relative z-10">
              {/* Eyebrow */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="hero-eyebrow-fairy"
              >
                <span className="hero-eyebrow-icon-fairy">✦</span>
                TECHNOLOGY SOLUTIONS AGENCY
              </motion.p>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="hero-headline-fairy"
              >
                <span className="hero-headline-line-1-fairy">
                  INNOVATE <span className="hero-ampersand-fairy">&</span>
                </span>
                <span className="hero-headline-line-2-fairy">TRANSCEND</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="hero-description-fairy"
              >
                Experience the Future of Digital Interaction. We help companies solve complex technological challenges, optimize operations, and scale their digital presence with AI-driven solutions.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
                className="hero-cta-group"
              >
                <motion.button
                  whileHover={{ y: -4 }}
                  whileTap={{ y: -2 }}
                  className="hero-btn-primary-fairy"
                >
                  <span>DISCOVER MORE</span>
                  <ArrowRight className="w-5 h-5" />
                  <div className="hero-btn-shimmer" />
                </motion.button>
                <motion.button
                  whileHover={{ y: -4 }}
                  whileTap={{ y: -2 }}
                  className="hero-btn-secondary-fairy"
                >
                  LEARN HOW
                </motion.button>
              </motion.div>

              {/* Stats Container */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.3 }}
                className="hero-stats-container"
              >
                {[
                  { number: '99.9%', label: 'UPTIME' },
                  { number: 'AI-POWERED', label: 'INSIGHTS' },
                  { number: '24/7', label: 'SUPPORT' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -4 }}
                    className="hero-stat-badge-fairy"
                  >
                    <div className="hero-stat-number-fairy">{stat.number}</div>
                    <div className="hero-stat-label-fairy">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-slate-400 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: '#89E5F5' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
