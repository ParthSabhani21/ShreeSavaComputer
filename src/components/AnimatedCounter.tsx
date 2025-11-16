import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';

interface AnimatedCounterProps {
  value?: string;
  end?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({ 
  value, 
  end, 
  suffix = '', 
  prefix = '', 
  duration = 2,
  className = "text-2xl mb-1"
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState('0');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);

      // If value prop is provided, parse it
      if (value) {
        const match = value.match(/^(\d+)(.*)$/);
        
        if (!match) {
          // If it's not a number format (like "24/7"), just show it directly
          setDisplayValue(value);
          return;
        }

        const targetNumber = parseInt(match[1], 10);
        const valueSuffix = match[2]; // This will be "+", "%", etc.

        animateCounter(targetNumber, valueSuffix);
      } else if (end !== undefined) {
        // If end prop is provided, use it
        animateCounter(end, suffix);
      }
    }
  }, [isInView, value, end, suffix, duration, hasAnimated]);

  const animateCounter = (targetNumber: number, targetSuffix: string) => {
    let startTime: number | null = null;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * targetNumber);

      setDisplayValue(prefix + currentCount + targetSuffix);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(prefix + targetNumber + targetSuffix);
      }
    };

    requestAnimationFrame(animate);
  };

  return <span ref={ref} className={className}>{displayValue}</span>;
}
