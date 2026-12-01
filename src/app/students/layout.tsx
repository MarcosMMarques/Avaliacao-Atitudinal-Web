import Image from "next/image";
import Link from "next/link";
import React from "react";
import projectLogo from "../icon.jpg";

export default function StudentsLayout({
  children,
}: {
  readonly children: React.ReactNode;
}): React.ReactElement {
  return (
    <>
      <header
        style={{
          backgroundColor: "#FFFFFF",
          borderBottom: "1px solid #E2E8F0",
        }}
      >
        <div
          style={{
            maxWidth: "1120px",
            minHeight: "76px",
            margin: "0 auto",
            padding: "12px 20px",
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <Link
            href="/students"
            aria-label="Ethos — ir para a lista de estudantes"
            style={{ display: "inline-flex", alignItems: "center", gap: "12px", color: "inherit", textDecoration: "none" }}
          >
            <Image
              src={projectLogo}
              alt="Logo do Ethos"
              width={48}
              height={48}
              priority
              style={{ borderRadius: "10px", objectFit: "cover" }}
            />
            <span>
              <strong style={{ display: "block", fontSize: "18px", letterSpacing: "0.04em" }}>
                ETHOS
              </strong>
              <span style={{ display: "block", color: "#64748B", fontSize: "13px" }}>
                Avaliação Atitudinal
              </span>
            </span>
          </Link>
        </div>
      </header>
      {children}
    </>
  );
}
