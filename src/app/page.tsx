"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { BranchId } from "@/data/gouldData";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { BranchSelector } from "@/components/BranchSelector";
import { DigitalMenu } from "@/components/DigitalMenu";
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
      <div className="min-h-screen bg-[#F3EDE2] text-[#231F1E]">
        <Navbar
          activeBranch={activeBranch}
          onSelectBranch={setActiveBranch}
        />

        <main>
          <HeroSection
            activeBranch={activeBranch}
            onSelectBranch={setActiveBranch}
          />

          <BranchSelector
            activeBranch={activeBranch}
            onSelectBranch={setActiveBranch}
          />

          <DigitalMenu
            activeBranch={activeBranch}
            onSelectBranch={setActiveBranch}
          />

          <ReservationSection
            activeBranch={activeBranch}
            onSelectBranch={setActiveBranch}
          />

          <SocialProofSection />
        </main>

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
