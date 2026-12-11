import React from "react";

export default function StudentsLoading(): React.ReactElement {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Carregando estudantes"
      className="mx-auto max-w-ethos px-ethos-4 py-ethos-6 font-ethos text-ethos-text sm:px-ethos-5 sm:py-ethos-8 md:px-ethos-6 lg:px-ethos-8"
    >
      <p className="mb-ethos-5 text-ethos-sm">
        Carregando estudantes...
      </p>
      <div aria-hidden="true" className="animate-pulse overflow-hidden rounded-ethos-md border border-ethos-line border-t-4 border-t-ethos-orange bg-ethos-surface">
        <div className="h-ethos-12 border-b border-ethos-line bg-ethos-orange-soft" />
        <div className="h-ethos-12 border-b border-ethos-line" />
        <div className="h-ethos-12 border-b border-ethos-line" />
        <div className="h-ethos-12" />
      </div>
    </main>
  );
}
