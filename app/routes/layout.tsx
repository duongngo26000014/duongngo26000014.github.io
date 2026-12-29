import { Outlet } from "react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ScrollToTopButton } from "../components/ScrollToTopButton";

export default function PortfolioLayout() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-[#F8F7F2] text-[#1A1715]">
      <Navbar />

      <div className="flex-1">
        <Outlet />
      </div>

      <Footer />

      <ScrollToTopButton />
    </div>
  );
}
