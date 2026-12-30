import type { ComponentType } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import type { Route } from "./+types/assignment";
import { ASSIGNMENTS, type AssignmentItem } from "../data/portfolio";
import { textContent } from "../constants";
import { AssignmentTemplate } from "../components/templates/AssignmentTemplate";
import { Assignment01 } from "../components/assignments/Assignment01";
import { Assignment02 } from "../components/assignments/Assignment02";
import { Assignment03 } from "../components/assignments/Assignment03";
import { Assignment04 } from "../components/assignments/Assignment04";
import { Assignment05 } from "../components/assignments/Assignment05";
import { Assignment06 } from "../components/assignments/Assignment06";
import { Assignment07 } from "../components/assignments/Assignment07";
import { VideoShowcase } from "../components/assignments/VideoShowcase";

interface EntryComponentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

const ENTRY_COMPONENTS: Record<string, ComponentType<EntryComponentProps>> = {
  "youtube-video": VideoShowcase,
  "thao-tac-tep-tin-thu-muc": Assignment01,
  "tim-kiem-thong-tin-hoc-thuat": Assignment02,
  "viet-prompt-hieu-qua": Assignment03,
  "cong-cu-hop-tac-truc-tuyen": Assignment04,
  "ai-tao-sinh-sang-tao-noi-dung": Assignment05,
  "su-dung-ai-co-trach-nhiem": Assignment06,
  "phan-tich-tai-lieu-ai": Assignment07,
};

export function meta({ params }: Route.MetaArgs) {
  const assignment = ASSIGNMENTS.find((item) => item.id === params.slug);
  if (!assignment) {
    return [{ title: textContent.site.assignmentNotFoundMetaTitle }];
  }
  const label = assignment.youtubeId
    ? textContent.video.navLabel
    : `${textContent.assignmentPage.navLabelPrefix} ${Number(assignment.number)}`;
  return [
    {
      title: `${label} · ${assignment.title} — ${textContent.site.ownerName}`,
    },
    { name: "description", content: assignment.summary },
  ];
}

export default function AssignmentPage() {
  const { slug } = useParams();
  const assignmentIndex = ASSIGNMENTS.findIndex((item) => item.id === slug);

  if (assignmentIndex === -1) {
    return (
      <main className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#EAE6DF] px-3.5 py-1.5 text-xs font-medium text-[#1A1715] hover:bg-[#E0DBD2] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{textContent.assignmentPage.backToHome}</span>
        </Link>
        <h1 className="mt-8 text-3xl font-bold tracking-tight text-[#1A1715]">
          {textContent.assignmentPage.notFoundHeading}
        </h1>
        <p className="mt-2 text-sm text-[#5E5852]">
          {textContent.assignmentPage.notFoundMessage}
        </p>
      </main>
    );
  }

  const assignment = ASSIGNMENTS[assignmentIndex];
  const EntryComponent = ENTRY_COMPONENTS[assignment.id] ?? AssignmentTemplate;

  return (
    <EntryComponent assignment={assignment} assignmentIndex={assignmentIndex} />
  );
}
