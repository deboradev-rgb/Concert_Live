import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownTimer() {
  const targetDate = new Date('2026-04-04T16:00:00').getTime();
  
  const calculateTimeLeft = (): TimeLeft => {
    const difference = targetDate - new Date().getTime();
    
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }
    
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const blocks = [
    { label: 'JOURS', value: timeLeft.days },
    { label: 'HEURES', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDES', value: timeLeft.seconds }
  ];

  return (
    <div className="flex items-center justify-center gap-3 md:gap-4">
      {blocks.map((block, index) => (
        <div key={block.label} className="flex items-center gap-3 md:gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.10)',
              borderRadius: '16px',
              padding: '16px 20px',
              backdropFilter: 'blur(24px)',
              minWidth: '80px',
              textAlign: 'center'
            }}
          >
            <motion.div
              key={block.value}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="text-4xl md:text-6xl"
              style={{
                fontFamily: 'var(--font-display)',
                color: '#FFFFFF',
                lineHeight: 1
              }}
            >
              {String(block.value).padStart(2, '0')}
            </motion.div>
            <div
              className="mt-2 text-[10px] uppercase tracking-wider"
              style={{
                fontFamily: 'var(--font-mono)',
                color: '#526371'
              }}
            >
              {block.label}
            </div>
          </motion.div>
          
          {index < blocks.length - 1 && (
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-3xl md:text-5xl"
              style={{
                color: '#B50C00',
                fontFamily: 'var(--font-display)'
              }}
            >
              :
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}
