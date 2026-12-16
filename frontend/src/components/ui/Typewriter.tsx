import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  words: string[];
  loop?: boolean;
  typingSpeed?: number;
  deletingSpeed?: number;
  delayBetweenWords?: number;
  className?: string;
}

export const Typewriter: React.FC<TypewriterProps> = ({
  words,
  loop = true,
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetweenWords = 2000,
  className = '',
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    
    const handleType = () => {
      const currentWord = words[currentWordIndex];
      
      if (isDeleting) {
        setCurrentText((prev) => currentWord.substring(0, prev.length - 1));
      } else {
        setCurrentText((prev) => currentWord.substring(0, prev.length + 1));
      }

      if (!isDeleting && currentText === currentWord) {
        if (!loop && currentWordIndex === words.length - 1) return;
        timer = setTimeout(() => setIsDeleting(true), delayBetweenWords);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      } else {
        timer = setTimeout(handleType, isDeleting ? deletingSpeed : typingSpeed);
      }
    };

    timer = setTimeout(handleType, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, loop, typingSpeed, deletingSpeed, delayBetweenWords]);

  // The box is as wide as the longest phrase (an invisible copy reserves the space) and the
  // typed text starts at its left edge. Centred text that grew letter by letter used to move
  // on every keystroke — Lighthouse counted each one as a layout shift.
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), '');
  return (
    <span className={`inline-grid ${className}`}>
      <span className="invisible col-start-1 row-start-1 whitespace-nowrap pr-3" aria-hidden="true">
        {longest}
      </span>
      <span className="col-start-1 row-start-1 inline-flex items-center whitespace-nowrap text-left">
        {currentText}
        <span className="animate-pulse border-r-2 border-primary ml-0.5 h-[1em]" aria-hidden="true" />
      </span>
    </span>
  );
};
