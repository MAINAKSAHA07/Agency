import { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const cursorX = useRef(0);
  const cursorY = useRef(0);
  const ringX = useRef(0);
  const ringY = useRef(0);

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    // Check if it's a touch device
    if ('ontouchstart' in window) {
      return;
    }

    const updateCursor = (e) => {
      // Account for body scale (0.8)
      // Get the actual body position and dimensions
      const body = document.body;
      const bodyRect = body.getBoundingClientRect();
      const scale = 0.8;
      
      // Calculate adjusted position
      // The body is scaled, so we need to map viewport coordinates to scaled coordinates
      // bodyRect.left gives us where the body starts in viewport coordinates
      // bodyRect.width gives us the scaled width
      // We need to find where the mouse is relative to the unscaled body
      const bodyLeft = bodyRect.left;
      const bodyTop = bodyRect.top;
      
      // Mouse position relative to the body's bounding box
      const relativeX = e.clientX - bodyLeft;
      const relativeY = e.clientY - bodyTop;
      
      // Adjust for scale: divide by scale to get position in unscaled space
      // Then add back the body offset
      cursorX.current = bodyLeft + (relativeX / scale);
      cursorY.current = bodyTop + (relativeY / scale);

      if (dotRef.current) {
        dotRef.current.style.left = `${cursorX.current}px`;
        dotRef.current.style.top = `${cursorY.current}px`;
      }

      // Ring follows with delay
      requestAnimationFrame(() => {
        if (ringRef.current) {
          ringX.current += (cursorX.current - ringX.current) * 0.15;
          ringY.current += (cursorY.current - ringY.current) * 0.15;
          ringRef.current.style.left = `${ringX.current}px`;
          ringRef.current.style.top = `${ringY.current}px`;
        }
      });
    };

    const handleMouseMove = (e) => {
      updateCursor(e);
    };

    const handleMouseEnter = () => {
      setIsHovering(true);
      if (dotRef.current) dotRef.current.classList.add('hover');
      if (ringRef.current) ringRef.current.classList.add('hover');
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      if (dotRef.current) dotRef.current.classList.remove('hover');
      if (ringRef.current) ringRef.current.classList.remove('hover');
    };

    const handleMouseDown = () => {
      setIsClicking(true);
      if (dotRef.current) dotRef.current.classList.add('click');
      if (ringRef.current) ringRef.current.classList.add('click');
    };

    const handleMouseUp = () => {
      setIsClicking(false);
      setTimeout(() => {
        if (dotRef.current) dotRef.current.classList.remove('click');
        if (ringRef.current) ringRef.current.classList.remove('click');
      }, 200);
    };

    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .card, input, textarea, select, [role="button"]');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    // Hide default cursor
    document.body.style.cursor = 'none';

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      document.body.style.cursor = 'auto';
    };
  }, []);

  // Don't render on mobile or if reduced motion is preferred
  if (typeof window !== 'undefined') {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return null;
    }
    if ('ontouchstart' in window) {
      return null;
    }
  }

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
};

export default CustomCursor;

