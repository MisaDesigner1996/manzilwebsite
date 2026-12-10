/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroAndTrust } from './components/HeroAndTrust';
import { ProblemAndSolution } from './components/ProblemAndSolution';
import { WhoItsForAndFeatures } from './components/WhoItsForAndFeatures';
import { Option1NewSections } from './components/Option1NewSections';
import { ClientLogosStrip } from './components/ClientLogosStrip';
import { HoaSpotlightAndSteps } from './components/HoaSpotlightAndSteps';
import { SecurityPricingSocialFaq } from './components/SecurityPricingSocialFaq';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { ActionModal, ModalMode } from './components/ActionModal';
import { Option2TopAndHero } from './components/option2/Option2TopAndHero';
import { Option2WorkflowAndFeatures } from './components/option2/Option2WorkflowAndFeatures';
import { Option2PricingFaqFooter } from './components/option2/Option2PricingFaqFooter';
import { Option3HeroAndAnalytics } from './components/option3/Option3HeroAndAnalytics';
import { Option3SectionsAndFooter } from './components/option3/Option3SectionsAndFooter';

export default function App() {
  const [designOption, setDesignOption] = useState<
    'option1' | 'option2' | 'option3'
  >('option1');
  const [modal, setModal] = useState<ModalMode>({ type: 'closed' });

  const switchOption = (option: 'option1' | 'option2' | 'option3') => {
    setDesignOption(option);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A] overflow-x-clip">
      {designOption === 'option1' ? (
        <>
          {/* OPTION 1 */}
          <Navbar
            onOpenLogin={() => setModal({ type: 'login' })}
            onOpenDemo={() => setModal({ type: 'demo' })}
          />

          <main className="flex-1">
            <HeroAndTrust onOpenDemo={() => setModal({ type: 'demo' })} />
            <ProblemAndSolution />
            <WhoItsForAndFeatures
              onOpenDemo={() => setModal({ type: 'demo' })}
            />
            <Option1NewSections
              onOpenDemo={(context) => setModal({ type: 'demo', context })}
            />
            <ClientLogosStrip />
            <HoaSpotlightAndSteps
              onOpenAssociationSetup={() => setModal({ type: 'association' })}
            />
            <SecurityPricingSocialFaq
              onOpenDemo={(context) => setModal({ type: 'demo', context })}
              onOpenContact={() => setModal({ type: 'contact' })}
            />
            <FinalCtaFooter
              onOpenDemo={() => setModal({ type: 'demo' })}
              onOpenContact={() => setModal({ type: 'contact' })}
              onOpenInfo={(title, body) =>
                setModal({ type: 'info', title, body })
              }
            />
          </main>
        </>
      ) : designOption === 'option2' ? (
        <>
          {/* OPTION 2 (Sendr.ai layout & typography adapted to Manzil palette & content) */}
          <main className="flex-1">
            <Option2TopAndHero
              onOpenLogin={() => setModal({ type: 'login' })}
              onOpenDemo={() => setModal({ type: 'demo' })}
            />
            <Option2WorkflowAndFeatures
              onOpenDemo={(context) => setModal({ type: 'demo', context })}
              onOpenAssociationSetup={() => setModal({ type: 'association' })}
            />
            <Option2PricingFaqFooter
              onOpenDemo={(context) => setModal({ type: 'demo', context })}
              onOpenContact={() => setModal({ type: 'contact' })}
              onOpenAssociationSetup={() => setModal({ type: 'association' })}
              onOpenInfo={(title, body) =>
                setModal({ type: 'info', title, body })
              }
            />
          </main>
        </>
      ) : (
        <>
          {/* OPTION 3 (Talkbase reference structure adapted to Manzil palette & content) */}
          <main className="flex-1">
            <Option3HeroAndAnalytics
              onOpenLogin={() => setModal({ type: 'login' })}
              onOpenDemo={(context) => setModal({ type: 'demo', context })}
            />
            <Option3SectionsAndFooter
              onOpenDemo={(context) => setModal({ type: 'demo', context })}
              onOpenContact={() => setModal({ type: 'contact' })}
              onOpenAssociationSetup={() => setModal({ type: 'association' })}
              onOpenInfo={(title, body) =>
                setModal({ type: 'info', title, body })
              }
            />
          </main>
        </>
      )}

      {/* Compact Floating Option Switcher so Option 1, Option 2, and Option 3 are all accessible */}
      <div
        role="group"
        aria-label="Switch landing page design option"
        className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 inline-flex items-center p-0.5 sm:p-1 rounded-full bg-[#110A24]/92 backdrop-blur-md border border-white/20 shadow-ref-lg"
      >
        {(
          [
            { id: 'option1', label: 'Option 1' },
            { id: 'option2', label: 'Option 2' },
            { id: 'option3', label: 'Option 3' },
          ] as const
        ).map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => switchOption(opt.id)}
            aria-pressed={designOption === opt.id}
            className={`px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              designOption === opt.id
                ? 'bg-white text-[#110A24] font-semibold'
                : 'text-white/80 hover:text-white'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <ActionModal
        modal={modal}
        onClose={() => setModal({ type: 'closed' })}
      />
    </div>
  );
}
