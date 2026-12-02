import React from "react";

export default function StudentsLoading(): React.ReactElement {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Carregando estudantes"
      style={{
        maxWidth: "1120px",
        margin: "0 auto",
        padding: "32px 20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: "#334155",
      }}
    >
      <p style={{ margin: "0 0 18px", fontSize: "15px" }}>
        Carregando estudantes...
      </p>
      <div
        aria-hidden="true"
        style={{
          height: "220px",
          border: "1px solid #E2E8F0",
          borderTop: "3px solid #DC9750",
          borderRadius: "12px",
          background:
            "linear-gradient(#FFF8F1 52px, transparent 52px), repeating-linear-gradient(to bottom, #FFFFFF 0, #FFFFFF 55px, #E2E8F0 56px, #FFFFFF 57px)",
        }}
      />
    </main>
  );
}
