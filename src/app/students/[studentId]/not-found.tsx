import Image from "next/image";
import Link from "next/link";
import React from "react";
import projectLogo from "../../icon.jpg";

export default function StudentNotFound(): React.ReactElement {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#FAFAF9",
        color: "#0F172A",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >

      <section
        aria-labelledby="student-not-found-title"
        style={{
          maxWidth: "560px",
          margin: "7vh auto 0",
          padding: "40px 28px",
          textAlign: "center",
          backgroundColor: "#FFFFFF",
          border: "1px solid #E2E8F0",
          borderTop: "4px solid #DC9750",
          borderRadius: "14px",
          boxShadow: "0 3px 12px rgba(15, 23, 42, 0.05)",
        }}
      >
        <p
          style={{
            margin: "0 0 8px",
            color: "#A65E1D",
            fontSize: "14px",
            fontWeight: 700,
            letterSpacing: "0.12em",
          }}
        >
          ERRO
        </p>
        <h1
          id="student-not-found-title"
          style={{ margin: "0 0 10px", fontSize: "26px" }}
        >
          Estudante não encontrado
        </h1>
        <p style={{ margin: "0 0 24px", color: "#64748B", lineHeight: 1.6 }}>
          Não encontramos um estudante com esse identificador.
        </p>
        <Link
          href="/students"
          style={{
            display: "inline-block",
            padding: "10px 16px",
            borderRadius: "8px",
            backgroundColor: "#DC9750",
            color: "#FFFFFF",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Voltar para estudantes
        </Link>
      </section>
    </main>
  );
}
