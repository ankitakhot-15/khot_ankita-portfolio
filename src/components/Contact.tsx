import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Linkedin,
  CheckCircle2,
  MessageSquare,
  Copy,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { PortfolioData, ContactFormData } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { TiltCard } from './TiltCard';

interface ContactProps {
  portfolio: PortfolioData;
}

export const Contact: React.FC<ContactProps> = ({ portfolio }) => {
  const { profile } = portfolio;
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'message' | null>(
    null
  );

  const recipientEmail = profile.socials.email;

  const getMailSubject = () => {
    return (
      formData.subject.trim() ||
      `Portfolio Contact Inquiry from ${formData.name || 'Visitor'}`
    );
  };

  const getMailBody = () => {
    return `Hi Ankita,\n\nName: ${formData.name}\nSender Email: ${formData.email}\nSubject: ${getMailSubject()}\n\nMessage:\n${formData.message}\n\n---\nSent from Portfolio Contact Form`;
  };

  const getGmailUrl = () => {
    const subject = encodeURIComponent(getMailSubject());
    const body = encodeURIComponent(getMailBody());
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${recipientEmail}&su=${subject}&body=${body}`;
  };

  const getMailtoUrl = () => {
    const subject = encodeURIComponent(getMailSubject());
    const body = encodeURIComponent(getMailBody());
    return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const handleCopy = async (field: 'email' | 'phone' | 'message', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section
      id="contact"
      className="section-glow-rule py-20 relative bg-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-mono mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>GET_IN_TOUCH</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-[-0.025em] leading-[1.08]">
            Get In <span className="text-teal-400">Touch</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base">
            Messages are routed directly to{' '}
            <strong className="text-teal-300 font-mono">{recipientEmail}</strong> for
            mobile &amp; web project inquiries or job opportunities.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Contact Info Card (Cols 1-5) */}
          <ScrollReveal direction="left" className="lg:col-span-5">
          <TiltCard maxTilt={5} glareOpacity={0.1} className="stat-card-sheen bg-slate-900/90 backdrop-blur-md border border-slate-800/90 hover:border-teal-500/40 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6 transition-colors">
            <div>
              <h3 className="font-heading font-bold text-xl text-white">
                Contact Information
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Reach out directly for Flutter Developer roles, freelance projects,
                or collaboration.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2.5 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="p-2.5 rounded-lg bg-teal-500/10 text-teal-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono text-slate-400">EMAIL</p>
                    <a
                      href={`mailto:${recipientEmail}`}
                      className="text-xs sm:text-sm text-white hover:text-teal-300 font-medium truncate block"
                    >
                      {recipientEmail}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', recipientEmail)}
                  aria-label="Copy email address"
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white text-[11px] font-mono flex items-center gap-1 cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-teal-400" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono text-slate-400">PHONE</p>
                    <a
                      href="tel:+919096863092"
                      className="text-xs sm:text-sm text-white hover:text-indigo-300 font-medium block"
                    >
                      {profile.socials.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('phone', profile.socials.phone || '+91-9096863092')
                  }
                  aria-label="Copy phone number"
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700/80 text-slate-300 hover:text-white text-[11px] font-mono flex items-center gap-1 cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-400">LOCATION</p>
                  <p className="text-xs sm:text-sm text-slate-200 font-medium">
                    {profile.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80">
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 hover:text-teal-300 hover:border-teal-500/40 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-teal-400" />
                <span>Connect on LinkedIn</span>
              </a>
            </div>
          </TiltCard>
          </ScrollReveal>

          {/* Right: Interactive Form Card (Cols 6-12) */}
          <ScrollReveal direction="right" delay={80} className="lg:col-span-7">
          <div className="stat-card-sheen bg-slate-900/90 backdrop-blur-md border border-slate-800/90 rounded-2xl p-6 sm:p-8 shadow-xl">
            {submitted ? (
              <div className="py-8 text-center space-y-6 fade-in-panel">
                <div className="w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-teal-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="font-heading font-bold text-2xl text-white">
                    Ready to Send Email!
                  </h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed mt-2">
                    Your message has been prepared for{' '}
                    <strong className="text-teal-300 font-mono">
                      {recipientEmail}
                    </strong>
                    . Choose an option below to deliver your mail:
                  </p>
                </div>

                {/* Dispatch Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 max-w-md mx-auto">
                  <a
                    href={getGmailUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open in Gmail Web</span>
                  </a>

                  <a
                    href={getMailtoUrl()}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-800 border border-teal-500/30 text-teal-300 font-semibold text-xs flex items-center justify-center gap-2 hover:bg-slate-700 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open Mail App</span>
                  </a>
                </div>

                {/* Copy Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => handleCopy('email', recipientEmail)}
                    className="px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Email Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-teal-400" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy('message', getMailBody())}
                    className="px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedField === 'message' ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Message Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                    <span>New Message</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading font-bold text-xl text-white">
                    Send a Direct Message
                  </h3>
                  <span className="text-[11px] font-mono text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded-full border border-teal-500/20">
                    To: {recipientEmail}
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono text-slate-400 mb-1"
                    >
                      YOUR NAME *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono text-slate-400 mb-1"
                    >
                      YOUR EMAIL *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="e.g. rahul@example.com"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono text-slate-400 mb-1"
                  >
                    SUBJECT
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="e.g. Flutter Mobile / Web Project Opportunity"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono text-slate-400 mb-1"
                  >
                    YOUR MESSAGE *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Describe your project requirement, job opportunity, or inquiry..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-3d-primary w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold text-sm shadow-lg shadow-teal-500/20 hover:shadow-teal-500/35 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Prepare Email / Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
