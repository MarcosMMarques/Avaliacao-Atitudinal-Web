"use client";

import Link from "next/link";
import React from "react";

type StudentDetailsErrorProps = {
  readonly error: Error & { digest?: string };
  readonly retry: () => void;
};

export default function StudentDetailsError({
  retry,
}: StudentDetailsErrorProps): React.ReactElement {
  return (
    <main
      role="alert"
      aria-live="assertive"
      className="mx-auto max-w-ethos-details px-ethos-4 py-ethos-6 font-ethos text-ethos-ink sm:px-ethos-5 sm:py-ethos-8 md:px-ethos-6"
    >
      <section className="rounded-ethos-md border border-ethos-monitor-line border-l-4 border-l-ethos-orange bg-ethos-surface p-ethos-4 sm:p-ethos-6">
        <h1 className="mb-ethos-2 text-ethos-lg font-semibold">
          Não foi possível carregar os dados do estudante
        </h1>
        <p className="mb-ethos-5 text-ethos-muted">
          Ocorreu um erro ao consultar o estudante. Tente novamente ou volte à
          lista.
        </p>
        <div className="flex flex-wrap items-center gap-ethos-4">
          <button
            type="button"
            onClick={retry}
            className="cursor-pointer rounded-ethos-sm bg-ethos-orange px-ethos-4 py-ethos-2 font-semibold text-ethos-ink hover:bg-ethos-orange-strong hover:text-ethos-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ethos-orange-strong"
          >
            Tentar novamente
          </button>
        </div>
      </section>
    </main>
  );
}
