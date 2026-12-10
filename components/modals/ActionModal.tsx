'use client';

import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { ModalMode } from '@/types';
import { Button } from '@/components/ui/Button';
import { FormField } from '@/components/ui/FormField';

export interface ActionModalProps {
  modal: ModalMode;
  onClose: () => void;
}

const MODAL_TITLES: Record<Exclude<ModalMode['type'], 'closed' | 'info'>, string> = {
  login: 'Log in',
  association: 'Set up your association',
  contact: 'Contact Us',
  demo: 'Book a Demo',
};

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-night/60 backdrop-blur-xs overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-white border border-brand-border-deep p-5 sm:p-8 shadow-card-lg relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-10 h-10 rounded-xl text-ink-modal-muted hover:text-brand-night hover:bg-brand-surface inline-flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {modal.type === 'info' ? (
          <div>
            <h3
              id="modal-heading"
              className="font-display text-2xl font-medium text-brand-night pr-8"
            >
              {modal.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-modal-muted">
              {modal.body}
            </p>
            <Button
              onClick={onClose}
              size="lg"
              className="mt-6 w-full rounded-xl font-semibold"
            >
              Close
            </Button>
          </div>
        ) : submitted ? (
          <div className="py-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-brand-tint text-brand-primary mx-auto flex items-center justify-center mb-4">
              <Check className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3
              id="modal-heading"
              className="font-display text-2xl font-medium text-brand-night"
            >
              {modal.type === 'login'
                ? 'Request received'
                : 'Thank you. We received your request.'}
            </h3>
            <p className="mt-2.5 text-sm text-ink-modal-muted">
              {modal.type === 'login'
                ? 'Portal access instructions have been sent to your email.'
                : 'Our team will get in touch to set up your properties or community.'}
            </p>
            <Button
              onClick={onClose}
              size="lg"
              className="mt-6 w-full rounded-xl font-semibold"
            >
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h3
              id="modal-heading"
              className="font-display text-2xl font-medium text-brand-night pr-8"
            >
              {MODAL_TITLES[modal.type]}
            </h3>
            <p className="mt-1.5 text-sm text-ink-modal-muted">
              {modal.type === 'demo' && modal.context
                ? `Selected: ${modal.context}`
                : modal.type === 'login'
                  ? 'Access your Manzil portal.'
                  : 'Book a short demo and see how Manzil fits your buildings.'}
            </p>

            <div className="mt-6 space-y-4">
              {modal.type !== 'login' && (
                <FormField
                  id="modal-name"
                  label="Name"
                  required
                  value={name}
                  onChange={setName}
                  placeholder="Your name"
                />
              )}

              <FormField
                id="modal-email"
                label="Email"
                type="email"
                required
                value={email}
                onChange={setEmail}
                placeholder="name@example.com"
              />

              {modal.type === 'login' ? (
                <FormField
                  id="modal-password"
                  label="Password"
                  type="password"
                  required
                  value={password}
                  onChange={setPassword}
                  placeholder="••••••••"
                />
              ) : (
                <>
                  <FormField
                    id="modal-phone"
                    label="Phone"
                    type="tel"
                    value={phone}
                    onChange={setPhone}
                    placeholder="+973 1700 4200"
                  />
                  {modal.type === 'contact' && (
                    <FormField
                      id="modal-message"
                      label="Message"
                      multiline
                      value={message}
                      onChange={setMessage}
                      placeholder="Tell us about your properties or association"
                    />
                  )}
                </>
              )}

              {error && (
                <p role="alert" className="text-xs font-medium text-danger">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full min-h-[48px] rounded-xl font-semibold"
              >
                {MODAL_TITLES[modal.type]}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
