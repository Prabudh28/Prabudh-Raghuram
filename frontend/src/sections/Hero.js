import { motion } from 'framer-motion';
import { ArrowDown, Send } from 'lucide-react';
import { Button } from '../components/ui/button';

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

      {/* Gold gradient orb */}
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
            <motion.p
              className="font-outfit text-xs uppercase tracking-[0.3em] text-gold-400 mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Data & Financial Analyst
            </motion.p>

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
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-gold-400/30 to-gold-600/10 rounded-2xl blur-sm" />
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
    </section>
  );
}
