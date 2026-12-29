import type { Route } from "./+types/home";
import { Banner } from "../components/Banner";
import { AssignmentStream } from "../components/AssignmentStream";
import { ProfileSidebar } from "../components/ProfileSidebar";
import { textContent } from "../constants";

export function meta({}: Route.MetaArgs) {
  return [
    { title: textContent.site.homeMetaTitle },
    {
      name: "description",
      content: textContent.site.homeMetaDescription,
    },
  ];
}

export default function Home() {
  return (
    <main className="mx-auto max-w-[1160px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <Banner />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12 items-start">
        <div className="lg:col-span-8">
          <AssignmentStream />
        </div>

        <div className="lg:col-span-4">
          <ProfileSidebar />
        </div>
      </div>
    </main>
  );
}
