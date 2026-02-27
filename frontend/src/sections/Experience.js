import { motion } from 'framer-motion';
import { Badge } from '../components/ui/badge';
import { experienceData } from '../data/portfolioData';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  return (
    <section
      id="experience"
      data-testid="experience-section"
      className="py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-outfit text-xs uppercase tracking-[0.3em] text-gold-400 mb-3">Experience</p>
          <h2 className="font-outfit font-bold text-2xl md:text-3xl tracking-tight text-foreground mb-12">
            Career Timeline
          </h2>
        </motion.div>

        <div className="relative border-l border-border/40 ml-4 md:ml-12 pl-8 md:pl-12">
          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              data-testid={`experience-card-${idx}`}
              className="relative mb-12 last:mb-0"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              {/* Timeline dot */}
              <div className="absolute -left-[2.55rem] md:-left-[3.55rem] top-1 w-5 h-5 rounded-full bg-background border-2 border-gold-400 flex items-center justify-center">
                <Briefcase className="h-2.5 w-2.5 text-gold-400" />
              </div>

              {/* Card */}
              <div className="bg-background/40 backdrop-blur-md border border-border/30 hover:border-gold-400/30 rounded-lg p-6 transition-colors duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                  <div>
                    <h3 className="font-outfit font-semibold text-lg text-foreground">
                      {exp.title}
                    </h3>
                    <p className="font-manrope text-sm text-gold-400">
                      {exp.company}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                    {exp.dates}
                  </span>
                </div>

                <p className="font-mono text-xs text-muted-foreground mb-4">{exp.location}</p>

                <ul className="space-y-2 mb-4">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="font-manrope text-sm text-muted-foreground leading-relaxed flex gap-2">
                      <span className="text-gold-400/60 mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-gold-400/60" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="text-xs font-mono border-border/50 text-muted-foreground rounded-sm"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
