import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription
} from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from '../components/ui/table';
import { Download, Lock, Unlock, Mail, Clock, User, RefreshCw, Eye, EyeOff } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminPanel() {
  const [open, setOpen] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${API}/admin/login`, { password });
      if (res.data.success) {
        setAuthenticated(true);
        fetchMessages(res.data.token);
        localStorage.setItem('admin_token', res.data.token);
      }
    } catch (err) {
      setError('Invalid password');
    }
    setLoading(false);
  };

  const fetchMessages = async (token) => {
    setLoading(true);
    try {
      const t = token || localStorage.getItem('admin_token');
      const res = await axios.get(`${API}/admin/messages`, {
        headers: { Authorization: `Bearer ${t}` }
      });
      setMessages(res.data);
    } catch (err) {
      setError('Failed to load messages');
      setAuthenticated(false);
      localStorage.removeItem('admin_token');
    }
    setLoading(false);
  };

  const downloadCSV = () => {
    if (!messages.length) return;
    const headers = ['Timestamp', 'Name', 'Email', 'Message', 'Source'];
    const rows = messages.map(m => [
      m.timestamp, m.name, m.email, `"${m.message.replace(/"/g, '""')}"`, m.source
    ]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio_messages_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    if (open) {
      const token = localStorage.getItem('admin_token');
      if (token) {
        setAuthenticated(true);
        fetchMessages(token);
      }
    }
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    setError('');
    setPassword('');
  };

  return (
    <>
      {/* Subtle admin trigger - small lock icon in footer area */}
      <button
        data-testid="admin-trigger"
        onClick={() => setOpen(true)}
        className="text-muted-foreground/30 hover:text-gold-400/60 transition-colors"
        title="Admin"
      >
        <Lock className="h-3 w-3" />
      </button>

      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent
          data-testid="admin-panel"
          className="max-w-4xl max-h-[85vh] overflow-y-auto bg-background/95 backdrop-blur-xl border-border/40"
        >
          <DialogHeader>
            <DialogTitle className="font-outfit font-bold text-lg text-foreground flex items-center gap-2">
              <Mail className="h-5 w-5 text-gold-400" />
              Contact Submissions
            </DialogTitle>
            <DialogDescription className="font-manrope text-sm text-muted-foreground">
              View and export all messages from your portfolio contact form.
            </DialogDescription>
          </DialogHeader>

          {!authenticated ? (
            <form onSubmit={handleLogin} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="font-outfit text-xs uppercase tracking-widest text-muted-foreground">
                  Admin Password
                </Label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    data-testid="admin-password-input"
                    className="bg-background/50 border-border/40 focus:border-gold-400 rounded-sm h-12 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              {error && (
                <p data-testid="admin-error" className="text-red-500 text-sm font-manrope">{error}</p>
              )}
              <Button
                type="submit"
                data-testid="admin-login-btn"
                disabled={loading || !password}
                className="bg-gold-400 text-black font-outfit font-medium rounded-sm hover:bg-gold-300 w-full h-11"
              >
                <Unlock className="mr-2 h-4 w-4" />
                {loading ? 'Verifying...' : 'Access Messages'}
              </Button>
            </form>
          ) : (
            <div className="space-y-4">
              {/* Action bar */}
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="bg-gold-400/10 text-gold-400 border-0 font-mono text-xs">
                  {messages.length} message{messages.length !== 1 ? 's' : ''}
                </Badge>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fetchMessages()}
                    data-testid="admin-refresh-btn"
                    className="border-border/40 text-muted-foreground hover:text-gold-400 rounded-sm"
                  >
                    <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
                    Refresh
                  </Button>
                  <Button
                    size="sm"
                    onClick={downloadCSV}
                    data-testid="admin-download-btn"
                    disabled={!messages.length}
                    className="bg-gold-400 text-black hover:bg-gold-300 rounded-sm"
                  >
                    <Download className="h-3.5 w-3.5 mr-1.5" />
                    Download CSV
                  </Button>
                </div>
              </div>

              {/* Messages table */}
              {messages.length > 0 ? (
                <div className="border border-border/30 rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border/30 hover:bg-transparent">
                        <TableHead className="font-outfit text-xs uppercase tracking-wider text-muted-foreground">
                          <Clock className="h-3 w-3 inline mr-1" /> Time
                        </TableHead>
                        <TableHead className="font-outfit text-xs uppercase tracking-wider text-muted-foreground">
                          <User className="h-3 w-3 inline mr-1" /> Name
                        </TableHead>
                        <TableHead className="font-outfit text-xs uppercase tracking-wider text-muted-foreground">
                          <Mail className="h-3 w-3 inline mr-1" /> Email
                        </TableHead>
                        <TableHead className="font-outfit text-xs uppercase tracking-wider text-muted-foreground">
                          Message
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {messages.map((msg, idx) => (
                        <TableRow key={msg.id || idx} className="border-border/20 hover:bg-muted/20">
                          <TableCell className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                            {new Date(msg.timestamp).toLocaleDateString('en-GB', {
                              day: '2-digit', month: 'short', year: 'numeric',
                              hour: '2-digit', minute: '2-digit'
                            })}
                          </TableCell>
                          <TableCell className="font-manrope text-sm text-foreground font-medium">
                            {msg.name}
                          </TableCell>
                          <TableCell>
                            <a
                              href={`mailto:${msg.email}`}
                              className="font-mono text-xs text-gold-400 hover:underline"
                            >
                              {msg.email}
                            </a>
                          </TableCell>
                          <TableCell className="font-manrope text-sm text-muted-foreground max-w-xs truncate">
                            {msg.message}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Mail className="h-8 w-8 text-muted-foreground/30 mx-auto mb-3" />
                  <p className="font-manrope text-sm text-muted-foreground">No messages yet</p>
                </div>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setAuthenticated(false);
                  localStorage.removeItem('admin_token');
                  setMessages([]);
                }}
                data-testid="admin-logout-btn"
                className="text-muted-foreground hover:text-red-400 text-xs"
              >
                Logout
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
