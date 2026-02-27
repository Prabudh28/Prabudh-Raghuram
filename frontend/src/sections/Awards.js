import { motion } from 'framer-motion';
import { awardsData, certificationsData } from '../data/portfolioData';
import { Award, ShieldCheck, Trophy, Globe } from 'lucide-react';

const awardIcons = [Trophy, Award, Award, Globe];

export default function Awards() {
  return (
    <section
      id="awards"
      data-testid="awards-section"
      className="py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-outfit text-xs uppercase tracking-[0.3em] text-gold-400 mb-3">Recognition</p>
          <h2 className="font-outfit font-bold text-2xl md:text-3xl tracking-tight text-foreground mb-12">
            Awards & Certifications
          </h2>
        </motion.div>

        {/* Awards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {awardsData.map((award, idx) => {
            const IconComp = awardIcons[idx] || Award;
            return (
              <motion.div
                key={idx}
                data-testid={`award-card-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                className="bg-background/40 backdrop-blur-md border border-border/30 hover:border-gold-400/30 rounded-lg p-6 transition-colors duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold-400/10 flex items-center justify-center">
                    <IconComp className="h-5 w-5 text-gold-400" />
                  </div>
                  <div>
                    <h3 className="font-outfit font-semibold text-base text-foreground">{award.title}</h3>
                    <p className="font-mono text-xs text-gold-400/80 mt-1">{award.org}</p>
                    <p className="font-manrope text-sm text-muted-foreground leading-relaxed mt-2">
                      {award.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="font-outfit text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-gold-400" />
            Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certificationsData.map((cert, idx) => (
              <motion.div
                key={idx}
                data-testid={`certification-card-${idx}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.3 }}
                className="border border-border/30 hover:border-gold-400/20 rounded-lg p-4 transition-colors duration-200"
              >
                <p className="font-outfit text-sm font-medium text-foreground">{cert.name}</p>
                <p className="font-mono text-xs text-muted-foreground mt-1">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
