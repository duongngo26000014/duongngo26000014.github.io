import type { AssignmentItem } from "../../data/portfolio";
import { VideoTemplate } from "../templates/VideoTemplate";

interface VideoShowcaseProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

export function VideoShowcase({
  assignment,
  assignmentIndex,
}: VideoShowcaseProps) {
  return (
    <VideoTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    />
  );
}
