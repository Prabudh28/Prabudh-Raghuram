import { useState } from 'react';
import { motion } from 'framer-motion';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription
} from '../components/ui/dialog';
import { ChevronLeft, ChevronRight, ExternalLink, GitBranch, X, Image as ImageIcon } from 'lucide-react';

export default function ProjectModal({ project, open, onClose }) {
  const [currentImg, setCurrentImg] = useState(0);

  if (!project) return null;

  const images = project.images || [];
  const hasImages = images.length > 0;

  const nextImg = () => setCurrentImg((prev) => (prev + 1) % images.length);
  const prevImg = () => setCurrentImg((prev) => (prev - 1 + images.length) % images.length);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        data-testid="project-modal"
        className="max-w-3xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-xl border-border/40"
      >
        <DialogHeader>
          <DialogTitle className="font-outfit font-bold text-xl text-foreground pr-8">
            {project.title}
          </DialogTitle>
          <DialogDescription className="font-mono text-xs text-gold-400">
            {project.subtitle}
          </DialogDescription>
        </DialogHeader>

        {/* Image carousel */}
        {hasImages && (
          <div className="relative rounded-lg overflow-hidden bg-black/20 border border-border/20">
            <div className="relative aspect-video">
              <img
                src={images[currentImg].url}
                alt={images[currentImg].caption}
                data-testid="project-modal-image"
                className="w-full h-full object-contain bg-black/40"
                loading="lazy"
              />

              {/* Navigation arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImg}
                    data-testid="project-modal-prev"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={nextImg}
                    data-testid="project-modal-next"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}

              {/* Image counter */}
              {images.length > 1 && (
                <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs font-mono px-2 py-1 rounded">
                  {currentImg + 1} / {images.length}
                </div>
              )}
            </div>

            {/* Caption */}
            <p className="text-xs font-manrope text-muted-foreground px-3 py-2 border-t border-border/20 flex items-center gap-1.5">
              <ImageIcon className="h-3 w-3 text-gold-400" />
              {images[currentImg].caption}
            </p>

            {/* Thumbnail dots */}
            {images.length > 1 && (
              <div className="flex justify-center gap-1.5 pb-2">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImg(idx)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      idx === currentImg ? 'bg-gold-400' : 'bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Long description */}
        <div className="space-y-3">
          {project.longDescription?.split('\n\n').map((para, idx) => (
            <div key={idx}>
              {para.startsWith('-') || para.startsWith('1.') ? (
                <ul className="space-y-1 ml-1">
                  {para.split('\n').map((line, lIdx) => (
                    <li key={lIdx} className="font-manrope text-sm text-muted-foreground leading-relaxed flex gap-2">
                      <span className="text-gold-400/60 mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-gold-400/60" />
                      <span>{line.replace(/^[-\d.]\s*/, '')}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-manrope text-sm text-muted-foreground leading-relaxed">
                  {para}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Impact highlight */}
        <div className="bg-gold-400/5 border border-gold-400/10 rounded-sm p-4">
          <p className="font-manrope text-sm text-gold-400/90 leading-relaxed flex items-start gap-2">
            <ExternalLink className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span className="font-medium">{project.impact}</span>
          </p>
        </div>

        {/* Tech stack */}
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

        {/* GitHub link */}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="project-modal-github"
            className="inline-flex items-center gap-2 font-manrope text-sm text-gold-400 hover:text-gold-300 transition-colors"
          >
            <GitBranch className="h-4 w-4" />
            View on GitHub
          </a>
        )}
      </DialogContent>
    </Dialog>
  );
}
