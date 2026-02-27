import { motion } from 'framer-motion';
import { Badge } from '../components/ui/badge';
import { educationData } from '../data/portfolioData';
import { GraduationCap, BookOpen } from 'lucide-react';

export default function Education() {
  return (
    <section
      id="education"
      data-testid="education-section"
      className="py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-outfit text-xs uppercase tracking-[0.3em] text-gold-400 mb-3">Education</p>
          <h2 className="font-outfit font-bold text-2xl md:text-3xl tracking-tight text-foreground mb-12">
            Academic Background
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              data-testid={`education-card-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-background/40 backdrop-blur-md border border-border/30 hover:border-gold-400/30 rounded-lg p-6 transition-colors duration-300"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gold-400/10 flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-gold-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-outfit font-semibold text-base text-foreground">
                    {edu.degree}
                  </h3>
                  <p className="font-manrope text-sm text-gold-400 mt-0.5">{edu.institution}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="font-mono text-xs text-muted-foreground">{edu.dates}</span>
                    <Badge className="bg-gold-400/10 text-gold-400 border-0 text-xs font-outfit rounded-sm">
                      {edu.grade}
                    </Badge>
                  </div>
                </div>
              </div>

              {edu.dissertation && (
                <div className="bg-muted/20 border border-border/20 rounded-sm p-3 mb-4">
                  <div className="flex items-start gap-2">
                    <BookOpen className="h-3.5 w-3.5 text-gold-400 mt-0.5 flex-shrink-0" />
                    <p className="font-manrope text-xs text-muted-foreground leading-relaxed">
                      <span className="text-foreground/70 font-medium">Dissertation: </span>
                      {edu.dissertation}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {edu.modules.map((mod) => (
                  <Badge
                    key={mod}
                    variant="outline"
                    className="text-xs font-mono border-border/40 text-muted-foreground rounded-sm"
                  >
                    {mod}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
