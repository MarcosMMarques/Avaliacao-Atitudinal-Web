import Link from "next/link";
import React from "react";
import type { Student, StudentStatus } from "../../types/domain";

export type StudentRowProps = {
  readonly student: Student;
};

const STATUS_LABELS: Readonly<Record<StudentStatus, string>> = {
  active: "Ativo",
  in_monitoring: "Monitoramento",
  transferred: "Transferido",
  inactive: "Inativo",
};

const STATUS_STYLES: Readonly<
  Record<StudentStatus, { readonly bg: string; readonly text: string; readonly border: string }>
> = {
  active: { bg: "#ECFDF5", text: "#065F46", border: "#A7F3D0" },
  in_monitoring: { bg: "#FFF4E8", text: "#8A4B12", border: "#F2C18D" },
  transferred: { bg: "#EFF6FF", text: "#1E40AF", border: "#BFDBFE" },
  inactive: { bg: "#F1F5F9", text: "#475569", border: "#CBD5E1" },
};

export function StudentRow({ student }: StudentRowProps): React.ReactElement {
  const statusLabel = STATUS_LABELS[student.status];
  const statusStyle = STATUS_STYLES[student.status];

  return (
    <tr>
      <th
        scope="row"
        style={{
          padding: "15px 20px",
          borderBottom: "1px solid #E2E8F0",
          textAlign: "left",
          fontWeight: 600,
        }}
      >
        <Link
          href={`/students/${student.id}`}
          aria-label={`Ver detalhes de ${student.name}`}
          style={{ color: "#0F172A", textDecoration: "none" }}
        >
          {student.name}
        </Link>
      </th>
      <td
        style={{
          padding: "15px 20px",
          borderBottom: "1px solid #E2E8F0",
          color: "#334155",
          whiteSpace: "nowrap",
        }}
      >
        {student.registration}
      </td>
      <td style={{ padding: "15px 20px", borderBottom: "1px solid #E2E8F0" }}>
        <span
          role="status"
          aria-label={`Status da matrícula: ${statusLabel}`}
          style={{
            display: "inline-block",
            backgroundColor: statusStyle.bg,
            color: statusStyle.text,
            border: `1px solid ${statusStyle.border}`,
            borderRadius: "9999px",
            padding: "4px 10px",
            fontSize: "12px",
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          {statusLabel}
        </span>
      </td>
    </tr>
  );
}
