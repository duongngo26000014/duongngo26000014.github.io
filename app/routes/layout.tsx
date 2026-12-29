import { useState } from "react";
import { Outlet } from "react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { SummaryModal } from "../components/DetailModals";
import { ScrollToTopButton } from "../components/ScrollToTopButton";

export interface PortfolioOutletContext {
  openSummary: () => void;
}

export default function PortfolioLayout() {
  const [summaryOpen, setSummaryOpen] = useState(false);

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[#F8F7F2] text-[#1A1715]">
      <Navbar
        summaryOpen={summaryOpen}
        onSelectSummary={() => setSummaryOpen(true)}
      />

      <div className="flex-1">
        <Outlet context={{ openSummary: () => setSummaryOpen(true) }} />
      </div>

      <Footer onOpenSummary={() => setSummaryOpen(true)} />

      <ScrollToTopButton />

      <SummaryModal
        open={summaryOpen}
        onClose={() => setSummaryOpen(false)}
      />
    </div>
  );
}
