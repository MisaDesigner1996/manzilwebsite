import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { AccountingIntegrationsSection } from '@/components/sections/AccountingIntegrationsSection';
import { ProblemSection } from '@/components/sections/ProblemSection';
import { SolutionHubSection } from '@/components/sections/SolutionHubSection';
import { WhoItsForSection } from '@/components/sections/WhoItsForSection';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { DifferentiatorsSection } from '@/components/sections/DifferentiatorsSection';
import { OwnersVaultSection } from '@/components/sections/OwnersVaultSection';
import { AgmManagementSection } from '@/components/sections/AgmManagementSection';
import { MobileSigningSection } from '@/components/sections/MobileSigningSection';
import { ChannelsSection } from '@/components/sections/ChannelsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ClientLogosSection } from '@/components/sections/ClientLogosSection';
import { HoaSpotlightSection } from '@/components/sections/HoaSpotlightSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { SecuritySection } from '@/components/sections/SecuritySection';
import { AcceptPaymentsSection } from '@/components/sections/AcceptPaymentsSection';
import { BahrainBankNetworkSection } from '@/components/sections/BahrainBankNetworkSection';
import { PricingSection } from '@/components/sections/PricingSection';
import { SocialProofSection } from '@/components/sections/SocialProofSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { FinalCtaFooter } from '@/components/sections/FinalCtaFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-ink overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <AccountingIntegrationsSection />
        <ProblemSection />
        <SolutionHubSection />
        <WhoItsForSection />
        <FeaturesSection />
        <DifferentiatorsSection />
        <OwnersVaultSection />
        <AgmManagementSection />
        <MobileSigningSection />
        <ChannelsSection />
        <TestimonialsSection />
        <ClientLogosSection />
        <HoaSpotlightSection />
        <HowItWorksSection />
        <SecuritySection />
        <AcceptPaymentsSection />
        <BahrainBankNetworkSection />
        <PricingSection />
        <SocialProofSection />
        <FaqSection />
        <FinalCtaFooter />
      </main>
    </div>
  );
}
