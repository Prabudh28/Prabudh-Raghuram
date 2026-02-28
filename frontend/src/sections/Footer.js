import { Linkedin, Github, Mail } from 'lucide-react';
import AdminPanel from './AdminPanel';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      data-testid="footer"
      className="border-t border-border/30 py-8"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <p className="font-manrope text-xs text-muted-foreground">
            &copy; {year} Prabudh Raghuram. All rights reserved.
          </p>
          <AdminPanel />
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/prabudh-raghuram/"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-linkedin"
            className="text-muted-foreground hover:text-gold-400 transition-colors"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/Prabudh28"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-github"
            className="text-muted-foreground hover:text-gold-400 transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="mailto:prabudh.uk28@gmail.com"
            data-testid="footer-email"
            className="text-muted-foreground hover:text-gold-400 transition-colors"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
