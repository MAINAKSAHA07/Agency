import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const CosmicFairy = ({ placement = 'hero' }) => {
  const fairyRef = useRef(null);

  useEffect(() => {
    if (placement === 'hero' && fairyRef.current) {
      const handleScroll = () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.3;
        if (fairyRef.current) {
          fairyRef.current.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [placement]);

  // Don't show on mobile - check after mount
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return null;
  }

  return (
    <motion.div
      ref={fairyRef}
      className={`cosmic-fairy cosmic-fairy-${placement}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      <svg
        viewBox="0 0 400 500"
        className="fairy-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="hairGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B4F8FF" />
            <stop offset="50%" stopColor="#89E5F5" />
            <stop offset="100%" stopColor="#5EC4D9" />
          </linearGradient>
          <linearGradient id="dressGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1A1F3A" />
            <stop offset="30%" stopColor="#4A3B6E" />
            <stop offset="60%" stopColor="#7C3AED" />
            <stop offset="80%" stopColor="#FFB685" />
            <stop offset="100%" stopColor="#FF9966" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="8" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Glow Aura */}
        <circle
          cx="200"
          cy="250"
          r="180"
          fill="url(#hairGradient)"
          opacity="0.15"
          filter="url(#softGlow)"
          className="fairy-glow"
        />

        {/* Hair - Multiple flowing strands */}
        <g className="hair-group">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.path
              key={`hair-${i}`}
              d={`M ${180 + i * 10} 80 Q ${160 + i * 15} ${40 + i * 5} ${140 + i * 20} ${20 + i * 10} T ${100 + i * 25} ${-10 + i * 15}`}
              stroke="url(#hairGradient)"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              filter="url(#glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: 1,
                opacity: 0.8,
                y: [0, -10, 0],
              }}
              transition={{
                pathLength: { duration: 1, delay: i * 0.2 },
                opacity: { duration: 1, delay: i * 0.2 },
                y: {
                  duration: 3 + i * 0.3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.3,
                },
              }}
            />
          ))}
        </g>

        {/* Star particles in hair */}
        {[...Array(12)].map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const radius = 60 + Math.random() * 40;
          const x = 200 + Math.cos(angle) * radius;
          const y = 100 + Math.sin(angle) * radius;
          return (
            <motion.g
              key={`star-${i}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0.6, 0.9, 0.6],
                scale: [0.8, 1.2, 0.8],
                x: [x, x + 10, x],
                y: [y, y - 15, y],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.2,
                ease: 'easeInOut',
              }}
            >
              <polygon
                points="0,-8 2,-2 8,-2 3,1 5,7 0,4 -5,7 -3,1 -8,-2 -2,-2"
                fill="#FCD34D"
                filter="url(#glow)"
                transform={`translate(${x}, ${y})`}
              />
            </motion.g>
          );
        })}

        {/* Body - Simple silhouette */}
        <motion.ellipse
          cx="200"
          cy="200"
          rx="35"
          ry="50"
          fill="#5EC4D9"
          opacity="0.9"
          filter="url(#glow)"
          animate={{
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Dress - Flowing cosmic pattern */}
        <motion.path
          d="M 165 200 Q 180 280, 200 350 Q 220 280, 235 200 Z"
          fill="url(#dressGradient)"
          opacity="0.9"
          filter="url(#glow)"
          animate={{
            d: [
              'M 165 200 Q 180 280, 200 350 Q 220 280, 235 200 Z',
              'M 165 200 Q 182 285, 200 355 Q 218 285, 235 200 Z',
              'M 165 200 Q 180 280, 200 350 Q 220 280, 235 200 Z',
            ],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Stars on dress */}
        {[...Array(20)].map((_, i) => {
          const x = 170 + (i % 5) * 15;
          const y = 220 + Math.floor(i / 5) * 30;
          return (
            <motion.circle
              key={`dress-star-${i}`}
              cx={x}
              cy={y}
              r="2"
              fill="#FCD34D"
              opacity="0.7"
              animate={{
                opacity: [0.5, 0.9, 0.5],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 2 + Math.random(),
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          );
        })}

        {/* Face - Simple peaceful expression */}
        <circle cx="200" cy="180" r="25" fill="#B4F8FF" opacity="0.3" filter="url(#softGlow)" />
        <circle cx="195" cy="175" r="2" fill="#1A1F3A" opacity="0.6" />
        <circle cx="205" cy="175" r="2" fill="#1A1F3A" opacity="0.6" />
        <path
          d="M 190 185 Q 200 190, 210 185"
          stroke="#1A1F3A"
          strokeWidth="2"
          fill="none"
          opacity="0.4"
          strokeLinecap="round"
        />

        {/* Energy trails */}
        {[0, 1, 2].map((i) => (
          <motion.path
            key={`trail-${i}`}
            d={`M ${200 + i * 20 - 20} 250 Q ${180 + i * 30} ${300 + i * 20}, ${150 + i * 40} ${400 + i * 30}`}
            stroke="#5EC4D9"
            strokeWidth="2"
            fill="none"
            opacity="0.4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1, 0],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Hands holding energy wisp */}
        <motion.ellipse
          cx="200"
          cy="220"
          rx="15"
          ry="8"
          fill="#B4F8FF"
          opacity="0.6"
          filter="url(#glow)"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.6, 0.8, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </svg>
    </motion.div>
  );
};

export default CosmicFairy;

