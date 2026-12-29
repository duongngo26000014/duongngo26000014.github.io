import { useOutletContext } from "react-router";
import type { Route } from "./+types/home";
import type { PortfolioOutletContext } from "./layout";
import { HeroBanner } from "../components/HeroBanner";
import { ProjectStream } from "../components/ProjectStream";
import { ProfileSidebar } from "../components/ProfileSidebar";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Alex Rivera — Independent Designer & Portfolio" },
    {
      name: "description",
      content:
        "Portfolio of Alex Rivera, independent designer working across visual identity, digital products, and motion.",
    },
  ];
}

export default function Home() {
  const { openSummary } = useOutletContext<PortfolioOutletContext>();

  return (
    <main className="mx-auto max-w-[1160px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <HeroBanner />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12 items-start">
        <div className="lg:col-span-8">
          <ProjectStream />
        </div>

        <div className="lg:col-span-4">
          <ProfileSidebar onOpenSummary={openSummary} />
        </div>
      </div>
    </main>
  );
}
