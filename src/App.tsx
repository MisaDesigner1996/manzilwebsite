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

export default function App() {
  const [modal, setModal] = useState<ModalMode>({ type: 'closed' });

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A] overflow-x-clip">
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

      <ActionModal
        modal={modal}
        onClose={() => setModal({ type: 'closed' })}
      />
    </div>
  );
}
