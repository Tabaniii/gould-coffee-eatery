"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { BranchId } from "@/data/gouldData";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { DigitalMenu } from "@/components/DigitalMenu";
import { BranchSelector } from "@/components/BranchSelector";
import { ReservationSection } from "@/components/ReservationSection";
import { SocialProofSection } from "@/components/SocialProofSection";
import { Footer } from "@/components/Footer";
import { NfcFeedbackModal } from "@/components/NfcFeedbackModal";
import { MobileStickyDock } from "@/components/MobileStickyDock";

export default function GouldLandingPage() {
  const [activeBranch, setActiveBranch] = useState<BranchId>("setiabudi");
  const [nfcModalOpen, setNfcModalOpen] = useState<boolean>(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg-primary text-ink-primary">
        <Navbar
          activeBranch={activeBranch}
          onSelectBranch={setActiveBranch}
        />

        <main>
          {/* Section 1: Editorial Hero + Live Branch Info Strip */}
          <HeroSection
            activeBranch={activeBranch}
            onSelectBranch={setActiveBranch}
          />

          {/* Section 2: Interactive Digital Menu (Printed Melbourne Hairline Layout) */}
          <DigitalMenu
            activeBranch={activeBranch}
            onSelectBranch={setActiveBranch}
          />

          {/* Section 3: Dual-Branch 2-Column Hub */}
          <BranchSelector
            activeBranch={activeBranch}
            onSelectBranch={setActiveBranch}
          />

          {/* Private Room (8-20 Pax) & Quick WhatsApp Reservation */}
          <ReservationSection
            activeBranch={activeBranch}
            onSelectBranch={setActiveBranch}
          />

          {/* Section 4: Smart Guest Experience, Reviews & Eightdel NFC Plaque Showcase */}
          <SocialProofSection
            activeBranch={activeBranch}
            onSelectBranch={setActiveBranch}
            onOpenNfcModal={() => setNfcModalOpen(true)}
          />
        </main>

        {/* Section 5: Deep Roasted Espresso Editorial Footer */}
        <Footer onOpenNfcDemo={() => setNfcModalOpen(true)} />

        <NfcFeedbackModal
          isOpen={nfcModalOpen}
          onOpen={() => setNfcModalOpen(true)}
          onClose={() => setNfcModalOpen(false)}
          activeBranch={activeBranch}
          onSelectBranch={setActiveBranch}
        />

        <MobileStickyDock
          activeBranch={activeBranch}
          onSelectBranch={setActiveBranch}
        />
      </div>
    </MotionConfig>
  );
}
