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
        className="mx-auto max-w-ethos-details px-ethos-4 pt-ethos-5 sm:px-ethos-5 sm:pt-ethos-6 md:px-ethos-6"
      >
        <Link
          href="/students"
          className="rounded-sm text-ethos-orange-strong no-underline hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ethos-orange-strong"
        >
          ← Voltar para estudantes
        </Link>
      </nav>
      {children}
    </>
  );
}
