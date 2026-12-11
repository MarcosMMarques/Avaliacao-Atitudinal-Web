import Image from "next/image";
import Link from "next/link";
import React from "react";
import projectLogo from "./icon.jpg";

export default function NotFound(): React.ReactElement {
  return (
    <main
      className="flex min-h-screen flex-col bg-ethos-page px-ethos-4 py-ethos-4 font-ethos text-ethos-ink sm:px-ethos-5 sm:py-ethos-5"
    >
      <header className="mx-auto w-full max-w-ethos">
        <Link
          href="/students"
          aria-label="Ethos — ir para a lista de estudantes"
          className="inline-flex items-center gap-ethos-3 text-inherit no-underline focus-visible:rounded-ethos-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ethos-orange-strong"
        >
          <Image
            src={projectLogo}
            alt="Logo do Ethos"
            width={40}
            height={40}
            className="rounded-ethos-md object-cover"
          />
          <strong className="text-ethos-lg">Ethos</strong>
        </Link>
      </header>

      <section
        aria-labelledby="not-found-title"
        className="mx-auto my-auto w-full max-w-ethos-message rounded-ethos-lg border border-ethos-line border-t-4 border-t-ethos-orange bg-ethos-surface p-ethos-4 text-center shadow-ethos-panel sm:p-ethos-8"
      >
        <p className="mb-ethos-2 text-ethos-sm font-bold uppercase tracking-widest text-ethos-orange-strong">
          ERRO 404
        </p>
        <h1 id="not-found-title" className="mb-ethos-2 text-ethos-title font-bold">
          Página não encontrada
        </h1>
        <p className="mb-ethos-6 leading-relaxed text-ethos-muted">
          O endereço acessado não corresponde a uma página disponível no Ethos.
        </p>
        <Link
          href="/students"
          className="inline-flex rounded-ethos-sm bg-ethos-orange px-ethos-4 py-ethos-2 font-semibold text-ethos-ink no-underline hover:bg-ethos-orange-strong hover:text-ethos-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ethos-orange-strong"
        >
          Ir para estudantes
        </Link>
      </section>
    </main>
  );
}
