"use client";

import React from "react";

type StudentsErrorProps = {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
};

export default function StudentsError({
  reset,
}: StudentsErrorProps): React.ReactElement {
  return (
    <main
      role="alert"
      aria-live="assertive"
      className="mx-auto max-w-ethos px-ethos-4 py-ethos-6 font-ethos text-ethos-ink sm:px-ethos-5 sm:py-ethos-8 md:px-ethos-6 lg:px-ethos-8"
    >
      <section className="rounded-ethos-md border border-ethos-monitor-line border-l-4 border-l-ethos-orange bg-ethos-surface p-ethos-4 sm:p-ethos-6">
        <h1 className="mb-ethos-2 text-ethos-lg font-semibold">
          Não foi possível carregar os estudantes
        </h1>
        <p className="mb-ethos-5 text-ethos-muted">
          Ocorreu um erro inesperado. Tente novamente.
        </p>
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-ethos-sm bg-ethos-orange px-ethos-4 py-ethos-2 text-ethos-ink font-semibold hover:bg-ethos-orange-strong hover:text-ethos-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ethos-orange-strong"
        >
          Tentar novamente
        </button>
      </section>
    </main>
  );
}
