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
          <p className="font-manrope text-base text-muted-foreground leading-relaxed mb-4">
            I'm an Analyst with enterprise experience building SQL pipelines and Power BI dashboards, and a retail insider who understands what those decisions look like at ground level.
          </p>
          <p className="font-manrope text-base text-muted-foreground leading-relaxed mb-4">
            My background spans financial data automation at Colt Technology Services, an MSc in FinTech with Business Analytics from the University of Westminster, and hands-on e-commerce analytics — from RFM customer segmentation to LTV modelling on UK transaction data. I've worked where the data gets made and where it gets used, which means I build things that actually get acted on.
          </p>
          <p className="font-manrope text-base text-muted-foreground leading-relaxed">
            I'm currently looking for a junior or associate data analyst role in retail, e-commerce, or FinTech in London and across the UK, where I can contribute from day one with SQL, Python, and Power BI while continuing to grow in cloud analytics and AI-assisted workflows.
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
