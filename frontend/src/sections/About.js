import { motion } from 'framer-motion';
import { Badge } from '../components/ui/badge';
import { skillsData } from '../data/portfolioData';
import { BarChart3, TrendingUp, Database, Cpu, Briefcase } from 'lucide-react';

const categoryIcons = {
  "Data & Analytics": <BarChart3 className="h-4 w-4" />,
  "Business Intelligence": <TrendingUp className="h-4 w-4" />,
  "Cloud & Engineering": <Database className="h-4 w-4" />,
  "Enterprise Systems": <Cpu className="h-4 w-4" />,
  "Business Analysis": <Briefcase className="h-4 w-4" />,
};

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-outfit text-xs uppercase tracking-[0.3em] text-gold-400 mb-3">About</p>
          <h2 className="font-outfit font-bold text-2xl md:text-3xl tracking-tight text-foreground mb-8">
            Who I Am
          </h2>
        </motion.div>

        <motion.div
          className="max-w-3xl mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <p className="font-manrope text-base text-muted-foreground leading-relaxed">
            I'm a Distinction-level MSc Fintech & Business Analytics graduate and Computer Science engineer with enterprise experience at COLT Technology Services. I bridge data and finance by building end-to-end analytical workflows — from automated ETL pipelines and risk models to real-time dashboards. I'm seeking Data Analyst, Financial Analyst, and Business Analytics roles where I can deliver data-driven insights across finance, insurance, risk, sustainability, or technology.
          </p>
        </motion.div>

        <div className="space-y-6">
          {Object.entries(skillsData).map(([category, skills], catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: catIdx * 0.08, duration: 0.4 }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-gold-400">{categoryIcons[category]}</span>
                <h3 className="font-outfit text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    data-testid={`skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
                    className="bg-muted/50 text-foreground/80 hover:bg-gold-400/10 hover:text-gold-400 border border-border/50 font-manrope text-xs px-3 py-1 transition-colors duration-200 rounded-sm"
                  >
                    {skill}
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
