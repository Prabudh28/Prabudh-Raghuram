import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Send, MapPin, Linkedin, Github } from 'lucide-react';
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
      <span className="animate-pulse text-gold-400/80">|</span>
    </span>
  );
}

// Floating particles component
function FloatingParticles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-gold-400/20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Interactive mouse-following glow
function MouseGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none overflow-hidden">
      <div
        className="absolute w-[400px] h-[400px] rounded-full transition-all duration-700 ease-out"
        style={{
          left: pos.x - 200,
          top: pos.y - 200,
          background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)',
        }}
      />
    </div>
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
      {/* Background image - London skyline */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1651430460312-6ff3a4c1efcd?crop=entropy&cs=srgb&fm=jpg&q=85&w=1920"
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/75 dark:bg-black/80" />
        {/* Bottom gradient fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)',
        backgroundSize: '80px 80px'
      }} />

      {/* Floating particles */}
      <FloatingParticles />

      {/* Mouse-following glow */}
      <MouseGlow />

      {/* Gold gradient orbs */}
      <div className="absolute top-1/4 -right-32 w-[600px] h-[600px] rounded-full bg-gold-400/8 blur-[150px] animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/3 -left-32 w-[500px] h-[500px] rounded-full bg-gold-400/5 blur-[120px] animate-pulse" style={{ animationDuration: '12s' }} />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text content */}
          <motion.div
            className="flex-1 text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Location tag */}
            <motion.div
              className="inline-flex items-center gap-1.5 bg-gold-400/10 border border-gold-400/20 rounded-full px-3 py-1 mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <MapPin className="h-3 w-3 text-gold-400" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-gold-400">London, UK</span>
            </motion.div>

            {/* Typing role */}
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

            {/* Name */}
            <motion.h1
              className="font-outfit font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Prabudh<br />
              <span className="text-gold-400 relative">
                Raghuram
                <motion.span
                  className="absolute -bottom-1 left-0 h-[2px] bg-gold-400/40"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
            </motion.h1>

            {/* Value statement */}
            <motion.p
              className="font-manrope text-base md:text-lg text-white/70 max-w-lg leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Turning complex data into actionable financial strategies. Specialising in automation, risk modelling, and real-time analytics across finance, insurance, and tech.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                data-testid="hero-view-projects-btn"
                className="bg-gold-400 text-black font-outfit font-medium tracking-wide rounded-sm hover:bg-gold-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300 px-7 h-12 text-sm"
                onClick={(e) => handleScroll(e, '#projects')}
              >
                View Projects
                <ArrowDown className="ml-2 h-4 w-4" />
              </Button>
              <Button
                data-testid="hero-contact-btn"
                variant="outline"
                className="border-white/20 text-white hover:border-gold-400/50 hover:text-gold-400 hover:bg-gold-400/5 font-outfit font-medium tracking-wide rounded-sm transition-all duration-300 px-7 h-12 text-sm"
                onClick={(e) => handleScroll(e, '#contact')}
              >
                Contact Me
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>

            {/* Social links inline */}
            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <a
                href="https://www.linkedin.com/in/prabudh-raghuram/"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-linkedin"
                className="flex items-center gap-2 text-white/40 hover:text-gold-400 transition-colors text-xs font-mono"
              >
                <Linkedin className="h-4 w-4" />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>
              <span className="text-white/10">|</span>
              <a
                href="https://github.com/Prabudh28"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-github"
                className="flex items-center gap-2 text-white/40 hover:text-gold-400 transition-colors text-xs font-mono"
              >
                <Github className="h-4 w-4" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Profile image with interactive border */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="relative group">
              {/* Animated ring */}
              <motion.div
                className="absolute -inset-3 rounded-2xl border border-gold-400/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                style={{
                  background: 'conic-gradient(from 0deg, transparent, rgba(212,175,55,0.15), transparent, rgba(212,175,55,0.15), transparent)',
                }}
              />
              <div className="absolute -inset-1 bg-gradient-to-br from-gold-400/30 via-transparent to-gold-600/10 rounded-2xl blur-sm group-hover:blur-md transition-all duration-500" />
              <img
                src="https://customer-assets.emergentagent.com/job_b5a40dac-384f-45db-bae8-c8a0f0581cba/artifacts/39vjbnys_LinkedinProfile.png"
                alt="Prabudh Raghuram"
                data-testid="hero-profile-image"
                className="relative w-56 h-56 md:w-72 md:h-72 rounded-2xl object-cover grayscale hover:grayscale-0 transition-all duration-700 border border-white/10 shadow-2xl"
              />
              {/* Status badge */}
              <motion.div
                className="absolute -bottom-2 -right-2 bg-background border border-border/40 rounded-full px-3 py-1.5 flex items-center gap-1.5"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, type: "spring" }}
              >
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="font-mono text-[10px] text-muted-foreground">Open to work</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-gold-400/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
