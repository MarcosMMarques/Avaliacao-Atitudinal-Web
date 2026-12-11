import Link from "next/link";
import React from "react";
import type { Student, StudentStatus } from "../../types/domain";
import { cn } from "../../lib/utils/cn";

export type StudentRowProps = {
  readonly student: Student;
};

const STATUS_LABELS: Readonly<Record<StudentStatus, string>> = {
  active: "Ativo",
  in_monitoring: "Monitoramento",
  transferred: "Transferido",
  inactive: "Inativo",
};

const STATUS_STYLES: Readonly<Record<StudentStatus, string>> = {
  active: "border-ethos-success-line bg-ethos-success-bg text-ethos-success-text",
  in_monitoring: "border-ethos-monitor-line bg-ethos-monitor-bg text-ethos-monitor-text",
  transferred: "border-ethos-info-line bg-ethos-info-bg text-ethos-info-text",
  inactive: "border-ethos-neutral-line bg-ethos-neutral-bg text-ethos-neutral-text",
};

export function StudentRow({ student }: StudentRowProps): React.ReactElement {
  const statusLabel = STATUS_LABELS[student.status];
  const statusStyle = STATUS_STYLES[student.status];

  return (
    <tr>
      <th scope="row" className="break-words border-b border-ethos-line px-ethos-2 py-ethos-3 text-left text-ethos-xs font-semibold sm:px-ethos-5 sm:py-ethos-4 sm:text-ethos-sm md:px-ethos-6">
        <Link
          href={`/students/${student.id}`}
          aria-label={`Ver detalhes de ${student.name}`}
          className="rounded-sm text-ethos-ink no-underline hover:text-ethos-orange-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ethos-orange-strong"
        >
          {student.name}
        </Link>
      </th>
      <td className="whitespace-nowrap border-b border-ethos-line px-ethos-2 py-ethos-3 text-ethos-2xs text-ethos-text sm:px-ethos-5 sm:py-ethos-4 sm:text-ethos-sm md:px-ethos-6">
        {student.registration}
      </td>
      <td className="border-b border-ethos-line px-ethos-2 py-ethos-3 sm:px-ethos-5 sm:py-ethos-4 md:px-ethos-6">
        <span
          role="status"
          aria-label={`Status da matrícula: ${statusLabel}`}
          className={cn(
            "inline-block whitespace-nowrap rounded-ethos-pill border px-ethos-1 py-ethos-1 text-ethos-2xs font-semibold sm:px-ethos-2 sm:text-ethos-xs",
            statusStyle,
          )}
        >
          {statusLabel}
        </span>
      </td>
    </tr>
  );
}
