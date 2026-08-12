import { motion, useInView, type Variants } from 'framer-motion';
import { useRef, useState, type CSSProperties } from 'react';

export interface StaggeredTextProps {
  text: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  by?: 'characters' | 'words';
  className?: string;
  parentClassName?: string;
  once?: boolean;
  animateOn?: 'view' | 'hover' | 'mount';
  ease?: number[];
  highlightWords?: string[];
  highlightClass?: string;
  style?: CSSProperties;
}

export default function StaggeredText({
  text,
  delay = 0,
  stagger = 0.035,
  duration = 0.5,
  direction = 'up',
  by = 'characters',
  className = '',
  parentClassName = '',
  once = true,
  animateOn = 'view',
  ease = [0.16, 1, 0.3, 1],
  highlightWords = [],
  highlightClass = 'text-[#d7ff60]',
  style,
}: StaggeredTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once, margin: '-40px' });
  const [isHovered, setIsHovered] = useState(false);

  const getOffset = () => {
    switch (direction) {
      case 'up':
        return { y: 28, x: 0 };
      case 'down':
        return { y: -28, x: 0 };
      case 'left':
        return { y: 0, x: 24 };
      case 'right':
        return { y: 0, x: -24 };
      default:
        return { y: 0, x: 0 };
    }
  };

  const offset = getOffset();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      x: offset.x,
      y: offset.y,
      scale: 0.92,
      filter: 'blur(4px)',
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration,
        ease: ease as [number, number, number, number],
      },
    },
  };

  const isAnimateActive = animateOn === 'mount' ? true : animateOn === 'hover' ? isHovered : isInView;

  if (by === 'words') {
    const words = text.split(' ');
    return (
      <motion.span
        ref={containerRef}
        className={`inline-flex flex-wrap gap-x-[0.3em] gap-y-[0.1em] ${parentClassName}`.trim()}
        variants={containerVariants}
        initial="hidden"
        animate={isAnimateActive ? 'visible' : 'hidden'}
        onMouseEnter={() => animateOn === 'hover' && setIsHovered(true)}
        onMouseLeave={() => animateOn === 'hover' && setIsHovered(false)}
        style={style}
      >
        {words.map((word, wordIndex) => {
          const isHighlighted = highlightWords.includes(word.replace(/[^a-zA-Z0-9]/g, ''));
          return (
            <motion.span
              key={`${word}-${wordIndex}`}
              variants={itemVariants}
              className={`inline-block ${isHighlighted ? highlightClass : className}`.trim()}
            >
              {word}
            </motion.span>
          );
        })}
      </motion.span>
    );
  }

  const words = text.split(' ');

  return (
    <motion.span
      ref={containerRef}
      className={`inline-flex flex-wrap gap-x-[0.3em] ${parentClassName}`.trim()}
      variants={containerVariants}
      initial="hidden"
      animate={isAnimateActive ? 'visible' : 'hidden'}
      onMouseEnter={() => animateOn === 'hover' && setIsHovered(true)}
      onMouseLeave={() => animateOn === 'hover' && setIsHovered(false)}
      style={style}
    >
      {words.map((word, wordIndex) => {
        const isHighlighted = highlightWords.includes(word.replace(/[^a-zA-Z0-9]/g, ''));
        return (
          <span key={`w-${wordIndex}`} className="inline-block whitespace-nowrap">
            {word.split('').map((char, charIndex) => (
              <motion.span
                key={`c-${wordIndex}-${charIndex}`}
                variants={itemVariants}
                className={`inline-block ${isHighlighted ? highlightClass : className}`.trim()}
              >
                {char}
              </motion.span>
            ))}
          </span>
        );
      })}
    </motion.span>
  );
}
