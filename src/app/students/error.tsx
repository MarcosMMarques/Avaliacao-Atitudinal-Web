"use client";

import React from "react";

type StudentsErrorProps = {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
};

export default function StudentsError({
  reset,
}: StudentsErrorProps): React.ReactElement {
  return (
    <main
      role="alert"
      aria-live="assertive"
      style={{
        maxWidth: "1120px",
        margin: "0 auto",
        padding: "32px 20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: "#0F172A",
      }}
    >
      <section
        style={{
          padding: "24px",
          backgroundColor: "#FFFFFF",
          border: "1px solid #F1C18D",
          borderLeft: "4px solid #DC9750",
          borderRadius: "12px",
        }}
      >
        <h1 style={{ margin: "0 0 8px", fontSize: "20px" }}>
          Não foi possível carregar os estudantes
        </h1>
        <p style={{ margin: "0 0 18px", color: "#64748B" }}>
          Ocorreu um erro inesperado. Tente novamente.
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            padding: "9px 14px",
            backgroundColor: "#DC9750",
            color: "#FFFFFF",
            border: "none",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Tentar novamente
        </button>
      </section>
    </main>
  );
}
