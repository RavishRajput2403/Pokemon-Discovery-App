import { useState, useEffect, useRef } from 'react';

export function useScrollDirection() {
      const [scrollDirection, setScrollDirection] = useState('up');
      useEffect(() => {
            const handleScroll = () => {
                  const currentScrollY = window.scrollY;

                  if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
                        setScrollDirection('down');
                  } else {
                        setScrollDirection('up');
                  }

                  lastScrollY.current = currentScrollY;
            };

            window.addEventListener('scroll', handleScroll, { passive: true });

            return () => window.removeEventListener('scroll', handleScroll);
      }, []);

      return scrollDirection;
}