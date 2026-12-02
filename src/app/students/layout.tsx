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
            minHeight: "64px",
            margin: "0 auto",
            padding: "10px 20px",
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
              width={40}
              height={40}
              priority
              style={{ borderRadius: "10px", objectFit: "cover" }}
            />
            <span>
              <strong style={{ display: "block", fontSize: "18px", fontWeight: 700 }}>
                Ethos
              </strong>
              <span style={{ display: "block", color: "#64748B", fontSize: "14px" }}>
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
