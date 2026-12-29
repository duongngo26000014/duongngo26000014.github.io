import type { AssignmentItem } from "../../data/portfolio";
import { AssignmentTemplate } from "../templates/AssignmentTemplate";

interface AssignmentProps {
  assignment: AssignmentItem;
  assignmentIndex: number;
}

export function Assignment06({ assignment, assignmentIndex }: AssignmentProps) {
  return (
    <AssignmentTemplate
      assignment={assignment}
      assignmentIndex={assignmentIndex}
    />
  );
}
