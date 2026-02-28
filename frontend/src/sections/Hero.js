import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Send } from 'lucide-react';
import { Button } from '../components/ui/button';

const roles = [
  "Data & Financial Analyst",
  "Automation Specialist",
  "Risk Modelling Expert",
  "Real-Time Analytics Engineer",
  "Data Pipeline Architect"
];

function TypingEffect() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx(charIdx + 1), 60);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(charIdx - 1), 30);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setRoleIdx((roleIdx + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  return (
    <span className="text-gold-400">
      {roles[roleIdx].substring(0, charIdx)}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export default function Hero() {
  const handleScroll = (e, target) => {
    e.preventDefault();
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      {/* Gold gradient orbs */}
      <div className="absolute top-1/4 -right-32 w-[500px] h-[500px] rounded-full bg-gold-400/5 blur-[120px]" />
      <div className="absolute bottom-1/4 -left-32 w-[400px] h-[400px] rounded-full bg-gold-400/3 blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text content */}
          <motion.div
            className="flex-1 text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <motion.div
              className="h-6 mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className="font-outfit text-xs uppercase tracking-[0.3em]">
                <TypingEffect />
              </p>
            </motion.div>

            <motion.h1
              className="font-outfit font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Prabudh<br />
              <span className="text-gold-400">Raghuram</span>
            </motion.h1>

            <motion.p
              className="font-manrope text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Turning complex data into actionable financial strategies. Specialising in automation, risk modelling, and real-time analytics across finance, insurance, and tech.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                data-testid="hero-view-projects-btn"
                className="bg-gold-400 text-black font-outfit font-medium tracking-wide rounded-sm hover:bg-gold-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 px-6 h-11"
                onClick={(e) => handleScroll(e, '#projects')}
              >
                View Projects
                <ArrowDown className="ml-2 h-4 w-4" />
              </Button>
              <Button
                data-testid="hero-contact-btn"
                variant="outline"
                className="border-border hover:border-gold-400/50 hover:text-gold-400 font-outfit font-medium tracking-wide rounded-sm transition-all duration-300 px-6 h-11"
                onClick={(e) => handleScroll(e, '#contact')}
              >
                Contact Me
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Profile image */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-gold-400/30 to-gold-600/10 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500" />
              <img
                src="https://customer-assets.emergentagent.com/job_b5a40dac-384f-45db-bae8-c8a0f0581cba/artifacts/39vjbnys_LinkedinProfile.png"
                alt="Prabudh Raghuram"
                data-testid="hero-profile-image"
                className="relative w-56 h-56 md:w-72 md:h-72 rounded-2xl object-cover grayscale hover:grayscale-0 transition-all duration-500 border border-white/10"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-gold-400/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
