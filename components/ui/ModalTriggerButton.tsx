'use client';

import React from 'react';
import { useModal } from '@/components/providers/ModalProvider';
import {
  buttonClasses,
  type ButtonRadius,
  type ButtonSize,
  type ButtonVariant,
} from '@/components/ui/Button';

export type ModalTriggerAction =
  | { kind: 'demo'; context?: string }
  | { kind: 'contact' }
  | { kind: 'association' }
  | { kind: 'login' }
  | { kind: 'info'; title: string; body: string };

export interface ModalTriggerButtonProps {
  action: ModalTriggerAction;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  radius?: ButtonRadius;
  lift?: boolean;
  className?: string;
  ariaLabel?: string;
}

export const ModalTriggerButton: React.FC<ModalTriggerButtonProps> = ({
  action,
  children,
  variant,
  size = 'md',
  radius = 'full',
  lift = false,
  className = '',
  ariaLabel,
}) => {
  const { openDemo, openContact, openAssociation, openLogin, openInfo } =
    useModal();

  const handleClick = () => {
    switch (action.kind) {
      case 'demo':
        openDemo(action.context);
        break;
      case 'contact':
        openContact();
        break;
      case 'association':
        openAssociation();
        break;
      case 'login':
        openLogin();
        break;
      case 'info':
        openInfo(action.title, action.body);
        break;
    }
  };

  const resolvedClass = variant
    ? buttonClasses({ variant, size, radius, lift, className })
    : className;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={ariaLabel}
      className={resolvedClass}
    >
      {children}
    </button>
  );
};
