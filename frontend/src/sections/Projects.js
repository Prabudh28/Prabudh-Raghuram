import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { projectsData, filterCategories } from '../data/portfolioData';
import { ExternalLink, GitBranch } from 'lucide-react';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === activeFilter);

  return (
    <section
      id="projects"
      data-testid="projects-section"
      className="py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-outfit text-xs uppercase tracking-[0.3em] text-gold-400 mb-3">Projects</p>
          <h2 className="font-outfit font-bold text-2xl md:text-3xl tracking-tight text-foreground mb-8">
            Selected Work
          </h2>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          className="flex flex-wrap gap-2 mb-10"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          {filterCategories.map((cat) => (
            <Button
              key={cat.id}
              data-testid={`filter-${cat.id}`}
              variant={activeFilter === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(cat.id)}
              className={`font-outfit text-xs tracking-wide rounded-sm transition-all duration-200 ${
                activeFilter === cat.id
                  ? 'bg-gold-400 text-black hover:bg-gold-300 border-gold-400'
                  : 'border-border/50 text-muted-foreground hover:border-gold-400/50 hover:text-gold-400'
              }`}
            >
              {cat.label}
            </Button>
          ))}
        </motion.div>

        {/* Project cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.title}
                data-testid={`project-card-${idx}`}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group bg-background/40 backdrop-blur-md border border-border/30 hover:border-gold-400/30 rounded-lg p-6 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-outfit font-semibold text-base text-foreground group-hover:text-gold-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground mt-1">{project.subtitle}</p>
                  </div>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`project-github-${idx}`}
                      className="text-muted-foreground hover:text-gold-400 transition-colors flex-shrink-0 ml-2"
                    >
                      <GitBranch className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <p className="font-manrope text-sm text-muted-foreground leading-relaxed mb-3 flex-1">
                  {project.description}
                </p>

                <div className="bg-gold-400/5 border border-gold-400/10 rounded-sm p-3 mb-4">
                  <p className="font-manrope text-xs text-gold-400/90 leading-relaxed flex items-start gap-2">
                    <ExternalLink className="h-3 w-3 mt-0.5 flex-shrink-0" />
                    {project.impact}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-xs font-mono bg-muted/30 text-muted-foreground border-0 rounded-sm"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
