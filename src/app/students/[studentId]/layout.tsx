import Link from "next/link";
import React from "react";

export default function StudentDetailsLayout({
  children,
}: {
  readonly children: React.ReactNode;
}): React.ReactElement {
  return (
    <>
      <nav
        aria-label="Navegação dos detalhes do estudante"
        style={{ maxWidth: "760px", margin: "0 auto", padding: "24px 20px 0" }}
      >
        <Link href="/students" style={{ color: "#8A5524", textDecoration: "none" }}>
          ← Voltar para estudantes
        </Link>
      </nav>
      {children}
    </>
  );
}
