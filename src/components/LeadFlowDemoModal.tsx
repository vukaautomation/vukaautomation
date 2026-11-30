import { AlertCircle, ArrowRight, CheckCircle2, Loader2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FormEvent, useEffect, useState } from 'react';
import { VUKA_EASE } from './MotionReveal';

const LEADFLOW_WEBHOOK_URL = 'https://hook.eu1.make.com/r1s76q4zu2d4ygs7pifryhgsz3k6rciu';

interface LeadFlowDemoModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  message: '',
};

export function LeadFlowDemoModal({ open, onClose }: LeadFlowDemoModalProps) {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, isSubmitting, onClose]);

  const handleClose = () => {
    if (isSubmitting) return;
    onClose();
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setStatus('idle');
    setErrorMessage('');
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch(LEADFLOW_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Webhook responded with status ${response.status}`);
      }

      setStatus('success');
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setErrorMessage('We could not trigger the LeadFlow engine right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="leadflow-demo-title"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-[#1A2530]/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.26, ease: VUKA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] max-h-[92vh] overflow-y-auto bg-white rounded-[22px] border border-[#E5E7EB] shadow-[0_24px_60px_rgba(15,23,42,0.22)]"
          >
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-[#E5E7EB] bg-[#F9F6F0] flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[#F4F7FC] border border-[#E5E7EB] grid place-items-center shrink-0">
                  <svg viewBox="0 0 48 48" className="w-7 h-7" aria-hidden="true">
                    <circle cx="24" cy="24" r="16" fill="none" stroke="#2B6BF3" strokeWidth="2.5" />
                    <circle cx="24" cy="24" r="9.5" fill="#F2F6FE" stroke="#2B6BF3" strokeWidth="2" />
                    <circle cx="24" cy="24" r="3.5" fill="#2B6BF3" />
                    <path
                      d="M24 4v6M24 38v6M4 24h6M38 24h6"
                      stroke="#2B6BF3"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#5B8DEF]">
                    Live Engine Demo
                  </p>
                  <h3
                    id="leadflow-demo-title"
                    className="font-display text-[19px] font-extrabold text-[#1A2530] leading-tight"
                  >
                    Deploy Vuka LeadFlow
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                disabled={isSubmitting}
                aria-label="Close modal"
                className="w-9 h-9 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#1A2530] text-[#4B5563] hover:text-[#1A2530] grid place-items-center transition-colors shrink-0 disabled:opacity-50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {status === 'success' ? (
                <div className="py-4 text-center">
                  <div className="mx-auto w-14 h-14 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] grid place-items-center mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] px-5 py-4 text-[#065F46]">
                    <p className="font-display text-[17px] font-bold leading-snug">
                      Lead Captured! Our Gemini AI is processing your data right now.
                    </p>
                  </div>
                  <p className="mt-4 text-[13.5px] leading-[1.6] text-[#4B5563]">
                    Your submission has been routed through the live LeadFlow automation pipeline.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full sm:w-auto h-10 px-5 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#2B6BF3] text-[13.5px] font-semibold text-[#1A2530] hover:text-[#2B6BF3] transition-colors cursor-pointer"
                    >
                      Test Another Lead
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="w-full sm:w-auto h-10 px-6 rounded-xl bg-[#2B6BF3] hover:bg-[#1E56D0] text-white text-[13.5px] font-semibold shadow-[0_8px_22px_rgba(43,107,243,0.22)] hover:-translate-y-0.5 transition-all duration-300 vuka-ease cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-[13.5px] leading-[1.55] text-[#4B5563]">
                    Enter your details below to trigger the live LeadFlow intake and AI qualification engine.
                  </p>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 text-[13px] font-medium text-[#B91C1C]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="leadflow-name"
                        className="block text-[12.5px] font-semibold text-[#1A2530] mb-1.5"
                      >
                        Name <span className="text-[#2B6BF3]">*</span>
                      </label>
                      <input
                        id="leadflow-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Thabo Mokoena"
                        disabled={isSubmitting}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F9F6F0] border border-[#E5E7EB] text-[14px] text-[#1A2530] placeholder:text-[#9CA3AF] focus:outline-none focus:bg-white focus:border-[#2B6BF3] focus:ring-3 focus:ring-[#2B6BF3]/12 transition-all disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="leadflow-email"
                        className="block text-[12.5px] font-semibold text-[#1A2530] mb-1.5"
                      >
                        Email <span className="text-[#2B6BF3]">*</span>
                      </label>
                      <input
                        id="leadflow-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="thabo@company.co.za"
                        disabled={isSubmitting}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F9F6F0] border border-[#E5E7EB] text-[14px] text-[#1A2530] placeholder:text-[#9CA3AF] focus:outline-none focus:bg-white focus:border-[#2B6BF3] focus:ring-3 focus:ring-[#2B6BF3]/12 transition-all disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="leadflow-phone"
                        className="block text-[12.5px] font-semibold text-[#1A2530] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="leadflow-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                        placeholder="+27 82 000 0000"
                        disabled={isSubmitting}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F9F6F0] border border-[#E5E7EB] text-[14px] text-[#1A2530] placeholder:text-[#9CA3AF] focus:outline-none focus:bg-white focus:border-[#2B6BF3] focus:ring-3 focus:ring-[#2B6BF3]/12 transition-all disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="leadflow-company"
                        className="block text-[12.5px] font-semibold text-[#1A2530] mb-1.5"
                      >
                        Company
                      </label>
                      <input
                        id="leadflow-company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                        placeholder="Acme Logistics (Pty) Ltd"
                        disabled={isSubmitting}
                        className="w-full h-11 px-3.5 rounded-xl bg-[#F9F6F0] border border-[#E5E7EB] text-[14px] text-[#1A2530] placeholder:text-[#9CA3AF] focus:outline-none focus:bg-white focus:border-[#2B6BF3] focus:ring-3 focus:ring-[#2B6BF3]/12 transition-all disabled:opacity-60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="leadflow-bottleneck"
                      className="block text-[12.5px] font-semibold text-[#1A2530] mb-1.5"
                    >
                      What is your biggest operational bottleneck? <span className="text-[#2B6BF3]">*</span>
                    </label>
                    <textarea
                      id="leadflow-bottleneck"
                      name="message"
                      rows={3}
                      required
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="e.g. Manual WhatsApp lead follow-ups and slow quote turnaround..."
                      disabled={isSubmitting}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F6F0] border border-[#E5E7EB] text-[14px] text-[#1A2530] placeholder:text-[#9CA3AF] focus:outline-none focus:bg-white focus:border-[#2B6BF3] focus:ring-3 focus:ring-[#2B6BF3]/12 transition-all resize-none disabled:opacity-60"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleClose}
                      disabled={isSubmitting}
                      className="h-11 px-4 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#8CA4D6] text-[13.5px] font-semibold text-[#4B5563] hover:text-[#1A2530] transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group h-11 px-6 rounded-xl bg-[#2B6BF3] hover:bg-[#1E56D0] text-white text-[14px] font-semibold shadow-[0_10px_26px_rgba(43,107,243,0.24)] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(43,107,243,0.32)] transition-all duration-300 vuka-ease inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-75 disabled:pointer-events-none cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Running Engine...</span>
                        </>
                      ) : (
                        <>
                          <span>Run Engine</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 vuka-ease group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
