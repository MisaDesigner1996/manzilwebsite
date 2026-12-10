import React, { useEffect, useState } from 'react';

export type ModalMode =
  | { type: 'closed' }
  | { type: 'demo'; context?: string }
  | { type: 'contact' }
  | { type: 'association' }
  | { type: 'login' }
  | { type: 'info'; title: string; body: string };

interface ActionModalProps {
  modal: ModalMode;
  onClose: () => void;
}

export const ActionModal: React.FC<ActionModalProps> = ({ modal, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setSubmitted(false);
    setError('');
    setName('');
    setEmail('');
    setPhone('');
    setPassword('');
    setMessage('');
  }, [modal]);

  useEffect(() => {
    if (modal.type === 'closed') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [modal.type, onClose]);

  if (modal.type === 'closed') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }
    if (modal.type === 'login' && password.trim().length < 4) {
      setError('Please enter your password.');
      return;
    }
    if (modal.type !== 'login' && !name.trim()) {
      setError('Please enter your name.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1040]/60 backdrop-blur-xs overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-white border border-[#E4DCF3] p-5 sm:p-8 shadow-ref-lg relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-10 h-10 rounded-xl text-[#6B6580] hover:text-[#1E1040] hover:bg-[#F8F6FB] inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A1F72]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {modal.type === 'info' ? (
          <div>
            <h3
              id="modal-heading"
              className="font-display text-2xl font-medium text-[#1E1040] pr-8"
            >
              {modal.title}
            </h3>
            <p className="mt-4 text-sm leading-[1.7] text-[#6B6580]">
              {modal.body}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[#3A1F72] hover:bg-[#2E185C] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : submitted ? (
          <div className="py-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#F2EEFB] text-[#3A1F72] mx-auto flex items-center justify-center mb-4">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3
              id="modal-heading"
              className="font-display text-2xl font-medium text-[#1E1040]"
            >
              {modal.type === 'login'
                ? 'Request received'
                : 'Thank you. We received your request.'}
            </h3>
            <p className="mt-2.5 text-sm text-[#6B6580]">
              {modal.type === 'login'
                ? 'Portal access instructions have been sent to your email.'
                : 'Our team will get in touch to set up your properties or community.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full min-h-[44px] px-5 py-2.5 rounded-xl bg-[#3A1F72] hover:bg-[#2E185C] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h3
              id="modal-heading"
              className="font-display text-2xl font-medium text-[#1E1040] pr-8"
            >
              {modal.type === 'login'
                ? 'Log in'
                : modal.type === 'association'
                ? 'Set up your association'
                : modal.type === 'contact'
                ? 'Contact Us'
                : 'Book a Demo'}
            </h3>
            <p className="mt-1.5 text-sm text-[#6B6580]">
              {modal.type === 'demo' && modal.context
                ? `Selected: ${modal.context}`
                : modal.type === 'login'
                ? 'Access your Manzil portal.'
                : 'Book a short demo and see how Manzil fits your buildings.'}
            </p>

            <div className="mt-6 space-y-4">
              {modal.type !== 'login' && (
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-xs font-semibold text-[#1F1B2E] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D7CBEF] bg-[#FAF8FD] text-sm text-[#1F1B2E] focus:bg-white focus:border-[#3A1F72] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#3A1F72]"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="modal-email"
                  className="block text-xs font-semibold text-[#1F1B2E] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="modal-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D7CBEF] bg-[#FAF8FD] text-sm text-[#1F1B2E] focus:bg-white focus:border-[#3A1F72] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#3A1F72]"
                />
              </div>

              {modal.type === 'login' ? (
                <div>
                  <label
                    htmlFor="modal-password"
                    className="block text-xs font-semibold text-[#1F1B2E] mb-1.5"
                  >
                    Password
                  </label>
                  <input
                    id="modal-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D7CBEF] bg-[#FAF8FD] text-sm text-[#1F1B2E] focus:bg-white focus:border-[#3A1F72] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#3A1F72]"
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor="modal-phone"
                      className="block text-xs font-semibold text-[#1F1B2E] mb-1.5"
                    >
                      Phone
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+973 1700 4200"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D7CBEF] bg-[#FAF8FD] text-sm text-[#1F1B2E] focus:bg-white focus:border-[#3A1F72] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#3A1F72]"
                    />
                  </div>
                  {modal.type === 'contact' && (
                    <div>
                      <label
                        htmlFor="modal-message"
                        className="block text-xs font-semibold text-[#1F1B2E] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="modal-message"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your properties or association"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#D7CBEF] bg-[#FAF8FD] text-sm text-[#1F1B2E] focus:bg-white focus:border-[#3A1F72] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#3A1F72]"
                      />
                    </div>
                  )}
                </>
              )}

              {error && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#3A1F72] hover:bg-[#2E185C] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {modal.type === 'login'
                  ? 'Log in'
                  : modal.type === 'association'
                  ? 'Set up your association'
                  : modal.type === 'contact'
                  ? 'Contact Us'
                  : 'Book a Demo'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
