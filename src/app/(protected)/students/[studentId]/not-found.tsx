import Link from "next/link";
import React from "react";

export default function StudentNotFound(): React.ReactElement {
  return (
    <main className="mx-auto w-full max-w-ethos-details px-ethos-4 py-ethos-6 font-ethos text-ethos-ink sm:px-ethos-5 sm:py-ethos-8 md:px-ethos-6">
      <section
        aria-labelledby="student-not-found-title"
        className="mx-auto mt-ethos-8 w-full max-w-ethos-message rounded-ethos-lg border border-ethos-line border-t-4 border-t-ethos-orange bg-ethos-surface p-ethos-4 text-center shadow-ethos-panel sm:mt-ethos-12 sm:p-ethos-8"
      >
        <p className="mb-ethos-2 text-ethos-sm font-bold uppercase tracking-widest text-ethos-orange-strong">
          ERRO
        </p>
        <h1 id="student-not-found-title" className="mb-ethos-2 text-ethos-title font-bold">
          Estudante não encontrado
        </h1>
        <p className="mb-ethos-6 leading-relaxed text-ethos-muted">
          Não encontramos um estudante com esse identificador.
        </p>
        <Link
          href="/students"
          className="inline-flex rounded-ethos-sm bg-ethos-orange px-ethos-4 py-ethos-2 font-semibold text-ethos-ink no-underline hover:bg-ethos-orange-strong hover:text-ethos-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ethos-orange-strong"
        >
          Voltar para estudantes
        </Link>
      </section>
    </main>
  );
}
