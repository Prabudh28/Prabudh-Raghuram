import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const GOOGLE_SCRIPT_URL = process.env.REACT_APP_GOOGLE_SCRIPT_URL;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const payload = {
      name: form.name,
      email: form.email,
      message: form.message,
      source: 'Portfolio'
    };

    try {
      // Save to MongoDB
      await axios.post(`${API}/contact`, payload);

      // Also send to Google Sheets if URL is configured
      if (GOOGLE_SCRIPT_URL) {
        fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          mode: 'no-cors',
          body: JSON.stringify(payload)
        }).catch(() => {}); // fire and forget
      }

      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error('Contact form error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left - text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-outfit text-xs uppercase tracking-[0.3em] text-gold-400 mb-3">Contact</p>
            <h2 className="font-outfit font-bold text-2xl md:text-3xl tracking-tight text-foreground mb-6">
              Let's Connect
            </h2>
            <p className="font-manrope text-base text-muted-foreground leading-relaxed mb-8 max-w-md">
              I'm actively looking for Data Analyst, Financial Analyst, and Business Analytics opportunities in London and across the UK. If you have a role that fits or would like to discuss a collaboration, I'd love to hear from you.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-sm bg-gold-400/10 flex items-center justify-center">
                  <Send className="h-3.5 w-3.5 text-gold-400" />
                </div>
                <a
                  href="mailto:prabudh.uk28@gmail.com"
                  data-testid="contact-email-link"
                  className="font-manrope text-sm text-muted-foreground hover:text-gold-400 transition-colors"
                >
                  prabudh.uk28@gmail.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right - form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <form
              onSubmit={handleSubmit}
              data-testid="contact-form"
              className="space-y-5"
            >
              <div className="space-y-2">
                <Label htmlFor="name" className="font-outfit text-xs uppercase tracking-widest text-muted-foreground">
                  Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  required
                  data-testid="contact-name-input"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-background/50 border-border/40 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 rounded-sm h-12 font-manrope"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="font-outfit text-xs uppercase tracking-widest text-muted-foreground">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  data-testid="contact-email-input"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="bg-background/50 border-border/40 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 rounded-sm h-12 font-manrope"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="font-outfit text-xs uppercase tracking-widest text-muted-foreground">
                  Message
                </Label>
                <Textarea
                  id="message"
                  required
                  data-testid="contact-message-input"
                  placeholder="Tell me about the opportunity..."
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="bg-background/50 border-border/40 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 rounded-sm font-manrope resize-none"
                />
              </div>

              <Button
                type="submit"
                data-testid="contact-submit-btn"
                disabled={status === 'sending'}
                className="bg-gold-400 text-black font-outfit font-medium tracking-wide rounded-sm hover:bg-gold-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 w-full h-12"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>

              {/* Status messages */}
              {status === 'success' && (
                <motion.div
                  data-testid="contact-success-message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-green-500 font-manrope text-sm"
                >
                  <CheckCircle className="h-4 w-4" />
                  Thanks! Your message has been sent.
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  data-testid="contact-error-message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-red-500 font-manrope text-sm"
                >
                  <AlertCircle className="h-4 w-4" />
                  Something went wrong. Please email me directly.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
