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
      <th scope="row" className="border-b border-ethos-line px-ethos-5 py-ethos-4 text-left font-semibold">
        <Link
          href={`/students/${student.id}`}
          aria-label={`Ver detalhes de ${student.name}`}
          className="rounded-sm text-ethos-ink no-underline hover:text-ethos-orange-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ethos-orange-strong"
        >
          {student.name}
        </Link>
      </th>
      <td className="whitespace-nowrap border-b border-ethos-line px-ethos-5 py-ethos-4 text-ethos-text">
        {student.registration}
      </td>
      <td className="border-b border-ethos-line px-ethos-5 py-ethos-4">
        <span
          role="status"
          aria-label={`Status da matrícula: ${statusLabel}`}
          className={cn(
            "inline-block whitespace-nowrap rounded-ethos-pill border px-ethos-2 py-ethos-0.5 text-ethos-xs font-semibold",
            statusStyle,
          )}
        >
          {statusLabel}
        </span>
      </td>
    </tr>
  );
}
