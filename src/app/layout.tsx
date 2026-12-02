import React from "react";

export const metadata = {
  title: "Ethos — Avaliação Atitudinal",
  description:
    "Sistema de acompanhamento e avaliação atitudinal formativa (Modelo de Domínio e Interface Mock)",
};

export default function RootLayout({
  children,
}: {
  readonly children: React.ReactNode;
}): React.ReactElement {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, backgroundColor: "#FAFAF9", color: "#0F172A" }}>
        {children}
      </body>
    </html>
  );
}
