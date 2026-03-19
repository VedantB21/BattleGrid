import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TypewriterTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  onComplete?: () => void;
  wordByWord?: boolean;
}

const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  speed = 80,
  delay = 0,
  className = '',
  onComplete,
  wordByWord = true,
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const delayTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(delayTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    if (wordByWord) {
      const words = text.split(' ');
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex < words.length) {
          setDisplayedText(words.slice(0, currentIndex + 1).join(' '));
          currentIndex++;
        } else {
          clearInterval(interval);
          onComplete?.();
        }
      }, speed);
      return () => clearInterval(interval);
    } else {
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(interval);
          onComplete?.();
        }
      }, speed / 3);
      return () => clearInterval(interval);
    }
  }, [started, text, speed, wordByWord, onComplete]);

  return (
    <AnimatePresence>
      <motion.span
        className={`${className}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {displayedText}
        <motion.span
          className="inline-block w-[2px] h-[1em] bg-command-green ml-1 align-middle"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.75, repeat: Infinity, repeatType: 'reverse' }}
        />
      </motion.span>
    </AnimatePresence>
  );
};

export default TypewriterText;
