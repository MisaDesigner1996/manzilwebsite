'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import type { ModalMode } from '@/types';
import { ActionModal } from '@/components/modals/ActionModal';

interface ModalContextValue {
  openDemo: (context?: string) => void;
  openContact: () => void;
  openAssociation: () => void;
  openLogin: () => void;
  openInfo: (title: string, body: string) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export const useModal = (): ModalContextValue => {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error('useModal must be used inside ModalProvider');
  }
  return ctx;
};

export interface ModalProviderProps {
  children: React.ReactNode;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
  const [modal, setModal] = useState<ModalMode>({ type: 'closed' });

  const openDemo = useCallback((context?: string) => {
    setModal({ type: 'demo', context });
  }, []);

  const openContact = useCallback(() => {
    setModal({ type: 'contact' });
  }, []);

  const openAssociation = useCallback(() => {
    setModal({ type: 'association' });
  }, []);

  const openLogin = useCallback(() => {
    setModal({ type: 'login' });
  }, []);

  const openInfo = useCallback((title: string, body: string) => {
    setModal({ type: 'info', title, body });
  }, []);

  const closeModal = useCallback(() => {
    setModal({ type: 'closed' });
  }, []);

  return (
    <ModalContext.Provider
      value={{
        openDemo,
        openContact,
        openAssociation,
        openLogin,
        openInfo,
        closeModal,
      }}
    >
      {children}
      <ActionModal modal={modal} onClose={closeModal} />
    </ModalContext.Provider>
  );
};
