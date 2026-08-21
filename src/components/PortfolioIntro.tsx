import { useEffect, useState, type CSSProperties } from 'react';
import { motion } from 'motion/react';

interface PortfolioIntroProps {
  onComplete: () => void;
}

type IntroStage = 'dark' | 'hi' | 'welcome' | 'message' | 'logo' | 'exit';

const particles = Array.from({ length: 16 }, (_, index) => index);

export default function PortfolioIntro({ onComplete }: PortfolioIntroProps) {
  const [stage, setStage] = useState<IntroStage>('hi');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timings = reducedMotion ? [40, 80, 120, 160, 220, 420] : [900, 1800, 2800, 3800, 4800, 5950];
    const timers = [
      window.setTimeout(() => setStage('hi'), timings[0]),
      window.setTimeout(() => setStage('welcome'), timings[1]),
      window.setTimeout(() => setStage('message'), timings[2]),
      window.setTimeout(() => setStage('logo'), timings[3]),
      window.setTimeout(() => setStage('exit'), timings[4]),
      window.setTimeout(onComplete, timings[5]),
    ];

    return () => timers.forEach(window.clearTimeout);
  }, [onComplete]);

  return (
    <motion.div
      className={`portfolio-intro portfolio-intro-${stage}`}
      initial={{ opacity: 1 }}
      animate={{ opacity: stage === 'exit' ? 0 : 1 }}
      transition={{ duration: stage === 'exit' ? 0.58 : 0.2, ease: 'easeInOut' }}
      aria-label="Opening portfolio introduction"
      role="status"
    >
      <div className="intro-aura" aria-hidden="true" />
      <div className="intro-grid" aria-hidden="true" />
      <div className="intro-sweep" aria-hidden="true" />
      <div className="intro-particles" aria-hidden="true">
        {particles.map((particle) => (
          <span key={particle} style={{ '--particle-index': particle } as CSSProperties} />
        ))}
      </div>

      <div className="intro-content">
        <div className="intro-mark" aria-hidden="true">
          <span>AI</span><span>∷</span>
        </div>
        <div className="intro-word-stage" aria-live="polite">
          <span className="intro-word intro-word-hi">HI</span>
          <span className="intro-word intro-word-welcome">WELCOME</span>
          <span className="intro-word intro-word-message">WELCOME TO MY DIGITAL SPACE</span>
        </div>
        <div className="intro-logo" aria-hidden="true"><span /><span /><span /></div>
        <p className="intro-subtitle">AI / NEURAL SYSTEMS / DIGITAL ENGINEERING</p>
        <div className="intro-progress" aria-hidden="true"><span /></div>
      </div>
    </motion.div>
  );
}
