import { useEffect, useRef, useState } from 'react';

const AutoScrollCarousel = ({ 
  children, 
  speed = 50, 
  direction = 'left',
  pauseOnHover = true,
  gap = 32,
  className = ''
}) => {
  const containerRef = useRef(null);
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const animationRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!scrollRef.current || isMobile) return;

    const scrollContainer = scrollRef.current;
    let scrollPosition = 0;
    let lastTime = performance.now();

    const animate = (currentTime) => {
      if (!isPaused && scrollContainer) {
        const deltaTime = currentTime - lastTime;
        const scrollAmount = (speed * deltaTime) / 16; // Normalize to 60fps
        
        if (direction === 'left') {
          scrollPosition += scrollAmount;
          const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
          
          if (scrollPosition >= maxScroll) {
            scrollPosition = 0;
          }
        } else {
          scrollPosition -= scrollAmount;
          if (scrollPosition <= 0) {
            scrollPosition = scrollContainer.scrollWidth - scrollContainer.clientWidth;
          }
        }
        
        scrollContainer.scrollLeft = scrollPosition;
        lastTime = currentTime;
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [speed, direction, isPaused, isMobile]);

  // Duplicate children for seamless loop
  const duplicatedChildren = [...children, ...children];

  return (
    <div
      ref={containerRef}
      className={`autoscroll-container ${className}`}
      onMouseEnter={() => pauseOnHover && !isMobile && setIsPaused(true)}
      onMouseLeave={() => pauseOnHover && !isMobile && setIsPaused(false)}
      onTouchStart={() => !isMobile && setIsPaused(true)}
      onTouchEnd={() => !isMobile && setIsPaused(false)}
    >
      <div
        ref={scrollRef}
        className="autoscroll-track"
        style={{
          display: 'flex',
          gap: `${gap}px`,
          overflowX: isMobile ? 'auto' : 'hidden',
          scrollBehavior: 'auto',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {duplicatedChildren.map((child, index) => (
          <div
            key={index}
            className="autoscroll-item"
            style={{
              flexShrink: 0,
            }}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AutoScrollCarousel;
