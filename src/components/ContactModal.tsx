import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ContactButton } from './ContactButton';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  'مدل‌سازی سه‌بعدی',
  'رندرینگ',
  'موشن دیزاین',
  'برندینگ',
  'طراحی وب',
];

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
      setService(SERVICE_OPTIONS[0]);
    }, 250);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0A2A]/70 p-4 backdrop-blur-sm"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-[36px] border-2 border-[#1A0A2A] bg-[#EEE9FB] p-6 text-right sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="بستن پنجره تماس"
              className="absolute left-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#1A0A2A] text-[#1A0A2A] transition-colors hover:bg-[#1A0A2A]/10"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="flex flex-col items-center gap-5 py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#360D58] text-[#EEE9FB]">
                  <Check className="h-8 w-8" />
                </div>
                <h2
                  id="contact-modal-title"
                  className="hero-heading font-display py-1 text-4xl sm:text-5xl"
                >
                  پیام ارسال شد
                </h2>
                <p className="max-w-sm text-base font-light leading-relaxed text-[#1A0A2A]/80">
                  ممنون{name ? ` ${name} عزیز` : ''}. معین درخواست «{service}» شما را بررسی می‌کند و به‌زودی با شما تماس می‌گیرد.
                </p>
                <ContactButton label="بستن" onClick={handleClose} />
              </div>
            ) : (
              <div>
                <h2
                  id="contact-modal-title"
                  className="hero-heading font-display mb-2 py-1 pl-12 text-4xl sm:text-5xl"
                >
                  در تماس باشیم
                </h2>
                <p className="mb-6 text-sm font-light text-[#1A0A2A]/75 sm:text-base">
                  چند خط درباره پروژه و زمان‌بندی موردنظرت بنویس.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-semibold text-[#1A0A2A]"
                    >
                      نام
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="نام شما"
                      className="w-full rounded-2xl border-2 border-[#1A0A2A]/25 bg-white/70 px-4 py-3 text-sm text-[#1A0A2A] placeholder:text-[#1A0A2A]/40 focus:border-[#6A12B8] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-semibold text-[#1A0A2A]"
                    >
                      ایمیل
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@studio.com"
                      className="w-full rounded-2xl border-2 border-[#1A0A2A]/25 bg-white/70 px-4 py-3 text-left text-sm text-[#1A0A2A] placeholder:text-[#1A0A2A]/40 focus:border-[#6A12B8] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-service"
                      className="text-xs font-semibold text-[#1A0A2A]"
                    >
                      خدمت موردنظر
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-2xl border-2 border-[#1A0A2A]/25 bg-white/70 px-4 py-3 text-sm text-[#1A0A2A] focus:border-[#6A12B8] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-semibold text-[#1A0A2A]"
                    >
                      توضیحات پروژه
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="بگو قرار است چه چیزی بسازیم..."
                      className="w-full resize-none rounded-2xl border-2 border-[#1A0A2A]/25 bg-white/70 px-4 py-3 text-sm text-[#1A0A2A] placeholder:text-[#1A0A2A]/40 focus:border-[#6A12B8] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <ContactButton type="submit" label="ارسال پیام" className="w-full" />
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
