import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { textContent } from "../constants";

export function ProfileSidebar() {
  return (
    <aside aria-label={textContent.profileSidebar.ariaLabel} className="lg:sticky lg:top-20">
      <div className="rounded-xl bg-[#EFECE6] p-6 sm:p-7">
        {/* <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#C85A32] uppercase">
        </p> */}

        <h2 className="mt-1.5 text-xl font-bold tracking-tight text-[#1A1715]">
          {textContent.profileSidebar.heading}
        </h2>

        {/* <p className="mt-3 text-sm leading-relaxed text-[#5E5852]">
        </p> */}

        <div className="my-5 border-t border-[#DFDAD0]" />

        <dl className="space-y-4">
          <div>
            <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
              {textContent.profileSidebar.location}
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-[#1A1715]">
              {textContent.profileSidebar.locationValue}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
              {textContent.profileSidebar.yearOfBirth}
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-[#1A1715]">
              {textContent.profileSidebar.yearOfBirthValue}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
              {textContent.profileSidebar.interests}
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-[#1A1715]">
              {textContent.profileSidebar.interestsValue}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8E8882] uppercase">
              {textContent.profileSidebar.hobbies}
            </dt>
            <dd className="mt-0.5 text-sm font-semibold text-[#1A1715]">
              {textContent.profileSidebar.hobbiesValue}
            </dd>
          </div>
        </dl>
      </div>
    </aside>
  );
}
