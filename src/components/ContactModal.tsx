import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Mail, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactModalProps {
  isOpen: boolean;
  initialSubject?: string;
  onClose: () => void;
}

export function ContactModal({
  isOpen,
  initialSubject = '',
  onClose,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubject(initialSubject);
    setSubmitted(false);
  }, [initialSubject, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio inquiry from ${name.trim() || 'visitor'}`
    );
    const mailBody = encodeURIComponent(
      `From: ${name.trim()} (${senderEmail.trim()})\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E4E4E7] bg-[#FAFAFA]">
          <span className="text-xs font-mono text-[#52525B]">
            Direct Contact
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#09090B] hover:bg-[#E4E4E7]/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 space-y-6">
          <div>
            <h3
              id="contact-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#09090B]"
            >
              Get in touch with {PROFILE.name}
            </h3>
            <p className="mt-1.5 text-sm text-[#52525B]">
              Reach out about backend engineering, applied AI work, or private code access.
            </p>
          </div>

          {/* Copyable Email Strip */}
          <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7]">
            <div className="flex items-center gap-2.5 min-w-0">
              <Mail className="w-4 h-4 text-[#52525B] shrink-0" />
              <span className="font-mono text-xs sm:text-sm text-[#09090B] truncate">
                {PROFILE.email}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#09090B] bg-white border border-[#E4E4E7] rounded-md hover:border-[#09090B] transition-colors shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {submitted ? (
            <div className="p-5 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] space-y-3">
              <p className="text-sm font-medium text-[#09090B]">
                Email client opened for {PROFILE.email}
              </p>
              <p className="text-xs text-[#52525B] leading-relaxed">
                If your default mail client did not launch automatically, copy the address above and send your note directly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-medium text-[#2563EB] hover:underline cursor-pointer"
              >
                Compose another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#27272A] mb-1.5"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Lovelace"
                    className="w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#27272A] mb-1.5"
                  >
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#27272A] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project inquiry or code access"
                  className="w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#27272A] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about your team, role, or repository request..."
                  className="w-full px-3.5 py-2.5 text-sm text-[#09090B] bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:border-[#2563EB] resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-[#52525B] hover:text-[#09090B] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Compose email</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
