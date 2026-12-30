import React, { useEffect, useState } from 'react';

interface WordRotateProps {
  words: string[];
  duration?: number;
  className?: string;
}

/**
 * Magic UI Word Rotate Component
 * Silky smooth vertical flip/rotate between key value propositions.
 */
export const WordRotate: React.FC<WordRotateProps> = ({
  words,
  duration = 2800,
  className = '',
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, duration);
    return () => clearInterval(interval);
  }, [words, duration]);

  return (
    <span className={`inline-flex overflow-hidden py-1 ${className}`}>
      <span
        key={words[index]}
        className="inline-block animate-slide-up-fade font-serif italic text-[#581825]"
      >
        {words[index]}
      </span>
    </span>
  );
};

