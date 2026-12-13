"use client";

import { useState } from "react";
import { BranchId } from "@/data/gouldData";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { DigitalMenu } from "@/components/DigitalMenu";
import { BranchSelector } from "@/components/BranchSelector";
import { ReservationSection } from "@/components/ReservationSection";
import { SocialProofSection } from "@/components/SocialProofSection";
import { Footer } from "@/components/Footer";
import { MobileStickyDock } from "@/components/MobileStickyDock";

export default function GouldLandingPage() {
  const [activeBranch, setActiveBranch] = useState<BranchId>("setiabudi");

  return (
    <div className="min-h-screen bg-bg-primary text-ink-primary">
      <Navbar
        activeBranch={activeBranch}
        onSelectBranch={setActiveBranch}
      />

      <main>
        <HeroSection
          activeBranch={activeBranch}
          onSelectBranch={setActiveBranch}
        />

        <DigitalMenu
          activeBranch={activeBranch}
          onSelectBranch={setActiveBranch}
        />

        <BranchSelector
          activeBranch={activeBranch}
          onSelectBranch={setActiveBranch}
        />

        <ReservationSection
          activeBranch={activeBranch}
          onSelectBranch={setActiveBranch}
        />

        <SocialProofSection
          activeBranch={activeBranch}
          onSelectBranch={setActiveBranch}
        />
      </main>

      <Footer />

      <MobileStickyDock
        activeBranch={activeBranch}
        onSelectBranch={setActiveBranch}
      />
    </div>
  );
}
