"use client";

import React from "react";
import type { AlertLevel, Student, StudentStatus } from "../../types/domain";

export type StudentCardProps = {
  readonly student: Student;
  readonly lastAssessmentSummary?: string;
  readonly onSelect?: (student: Student) => void;
};

const STATUS_LABELS: Readonly<Record<StudentStatus, string>> = {
  active: "Ativo",
  in_monitoring: "Em acompanhamento",
  transferred: "Transferido",
  inactive: "Inativo",
};

const STATUS_STYLES: Readonly<
  Record<StudentStatus, { readonly bg: string; readonly text: string; readonly border: string }>
> = {
  active: {
    bg: "#ECFDF5",
    text: "#065F46",
    border: "#A7F3D0",
  },
  in_monitoring: {
    bg: "#FEF3C7",
    text: "#92400E",
    border: "#FDE68A",
  },
  transferred: {
    bg: "#EFF6FF",
    text: "#1E40AF",
    border: "#BFDBFE",
  },
  inactive: {
    bg: "#F1F5F9",
    text: "#475569",
    border: "#CBD5E1",
  },
};

const ALERT_LABELS: Readonly<Record<AlertLevel, string>> = {
  NORMAL: "Normal",
  ATENCAO: "Atenção",
  PRIORITARIO: "Prioritário",
};

const ALERT_STYLES: Readonly<
  Record<AlertLevel, { readonly bg: string; readonly text: string }>
> = {
  NORMAL: { bg: "#F8FAFC", text: "#334155" },
  ATENCAO: { bg: "#FFFBEB", text: "#B45309" },
  PRIORITARIO: { bg: "#FEF2F2", text: "#B91C1C" },
};

export function StudentCard({
  student,
  lastAssessmentSummary,
  onSelect,
}: StudentCardProps): React.ReactElement {
  const statusLabel = STATUS_LABELS[student.status];
  const statusStyle = STATUS_STYLES[student.status];
  const alertLabel = ALERT_LABELS[student.alertLevel];
  const alertStyle = ALERT_STYLES[student.alertLevel];

  return (
    <article
      aria-label={`Cartão do estudante ${student.name}, matrícula ${student.registration}, status ${statusLabel}`}
      style={{
        backgroundColor: "#FFFFFF",
        border: "1px solid #E2E8F0",
        borderRadius: "12px",
        padding: "18px 20px",
        boxShadow: "0 1px 3px rgba(15, 23, 42, 0.06)",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flex: "1 1 220px",
            minWidth: 0,
          }}
        >
          <span
            role="img"
            aria-label={`Iniciais de ${student.name}`}
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              backgroundColor: "#1E293B",
              color: "#F8FAFC",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "14px",
              flexShrink: 0,
            }}
          >
            {student.name
              .split(" ")
              .slice(0, 2)
              .map((part) => part.charAt(0).toUpperCase())
              .join("")}
          </span>
          <div style={{ minWidth: 0 }}>
            <h2
              style={{
                margin: 0,
                fontSize: "16px",
                fontWeight: 600,
                color: "#0F172A",
                overflowWrap: "anywhere",
              }}
            >
              {student.name}
            </h2>
            <p
              style={{
                margin: "2px 0 0 0",
                fontSize: "13px",
                color: "#64748B",
              overflowWrap: "anywhere",
              }}
            >
              {student.email}
            </p>
          </div>
        </div>

        <span
          role="img"
          aria-label={`Status do estudante: ${statusLabel}`}
          style={{
            backgroundColor: statusStyle.bg,
            color: statusStyle.text,
            border: `1px solid ${statusStyle.border}`,
            borderRadius: "9999px",
            padding: "4px 10px",
            fontSize: "12px",
            fontWeight: 600,
            whiteSpace: "nowrap",
            flexShrink: 0,
            marginLeft: "auto",
          }}
        >
          {statusLabel}
        </span>
      </header>

      <dl
        style={{
          margin: 0,
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "10px",
          backgroundColor: "#F8FAFC",
          borderRadius: "8px",
          padding: "10px 12px",
        }}
      >
        <div>
          <dt
            style={{
              fontSize: "11px",
              fontWeight: 600,
              textTransform: "uppercase",
              color: "#64748B",
            }}
          >
            Matrícula
          </dt>
          <dd
            style={{
              margin: "2px 0 0 0",
              fontSize: "13px",
              fontWeight: 600,
              color: "#0F172A",
            }}
          >
            {student.registration}
          </dd>
        </div>

        <div>
          <dt
            style={{
              fontSize: "11px",
              fontWeight: 600,
              textTransform: "uppercase",
              color: "#64748B",
            }}
          >
            Turma · Série
          </dt>
          <dd
            style={{
              margin: "2px 0 0 0",
              fontSize: "13px",
              fontWeight: 600,
              color: "#0F172A",
            }}
          >
            {student.className} · Série {student.classSeries}
          </dd>
        </div>

        <div>
          <dt
            style={{
              fontSize: "11px",
              fontWeight: 600,
              textTransform: "uppercase",
              color: "#64748B",
            }}
          >
            Alerta Atitudinal
          </dt>
          <dd
            style={{
              margin: "2px 0 0 0",
              fontSize: "12px",
              fontWeight: 600,
              color: alertStyle.text,
              backgroundColor: alertStyle.bg,
              display: "inline-block",
              padding: "1px 6px",
              borderRadius: "4px",
            }}
          >
            {alertLabel}
          </dd>
        </div>
      </dl>

      {lastAssessmentSummary ? (
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            color: "#334155",
          }}
        >
          {lastAssessmentSummary}
        </p>
      ) : null}

      {onSelect ? (
        <footer
          style={{
            display: "flex",
            justifyContent: "flex-end",
            borderTop: "1px solid #F1F5F9",
            paddingTop: "10px",
          }}
        >
          <button
            type="button"
            aria-label={`Selecionar estudante ${student.name}`}
            onClick={() => onSelect(student)}
            style={{
              backgroundColor: "#0F172A",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "6px",
              padding: "6px 12px",
              fontSize: "13px",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Ver histórico atitudinal
          </button>
        </footer>
      ) : null}
    </article>
  );
}
