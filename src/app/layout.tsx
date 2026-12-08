import React from "react";
import "./globals.css";

export const metadata = {
  title: "Ethos - Avaliação Atitudinal",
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
      <body>{children}</body>
    </html>
  );
}
