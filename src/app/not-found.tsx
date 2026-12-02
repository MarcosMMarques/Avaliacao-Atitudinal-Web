import Image from "next/image";
import Link from "next/link";
import React from "react";
import projectLogo from "./icon.jpg";

export default function NotFound(): React.ReactElement {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "20px",
        backgroundColor: "#FAFAF9",
        color: "#0F172A",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <header style={{ maxWidth: "1120px", margin: "0 auto" }}>
        <Link
          href="/students"
          aria-label="Ethos — ir para a lista de estudantes"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            color: "inherit",
            textDecoration: "none",
          }}
        >
          <Image
            src={projectLogo}
            alt="Logo do Ethos"
            width={40}
            height={40}
            style={{ borderRadius: "10px", objectFit: "cover" }}
          />
          <strong style={{ fontSize: "18px" }}>Ethos</strong>
        </Link>
      </header>

      <section
        aria-labelledby="not-found-title"
        style={{
          maxWidth: "560px",
          margin: "12vh auto 0",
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
          ERRO 404
        </p>
        <h1 id="not-found-title" style={{ margin: "0 0 10px", fontSize: "26px" }}>
          Página não encontrada
        </h1>
        <p style={{ margin: "0 0 24px", color: "#64748B", lineHeight: 1.6 }}>
          O endereço acessado não corresponde a uma página disponível no Ethos.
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
          Ir para estudantes
        </Link>
      </section>
    </main>
  );
}
