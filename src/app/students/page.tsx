"use client";

import React, { useEffect, useState } from "react";
import { StudentRow } from "../../components/students/student-row";
import { listStudents } from "../../lib/data";
import type { Student } from "../../types/domain";

export default function StudentsPage(): React.ReactElement {
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadStudents(): Promise<void> {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const result = await listStudents();
        if (!cancelled) {
          setStudents(result);
          setIsLoading(false);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          const message =
            err instanceof Error
              ? err.message
              : "Não foi possível carregar a lista de estudantes.";
          setErrorMessage(message);
          setIsLoading(false);
        }
      }
    }

    void loadStudents();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main
      aria-label="Página de listagem de estudantes do sistema Ethos"
      className="mx-auto max-w-ethos px-ethos-4 py-ethos-6 font-ethos text-ethos-ink sm:px-ethos-5 sm:py-ethos-8 md:px-ethos-6 lg:px-ethos-8"
    >
      <header className="mb-ethos-6 border-l-4 border-ethos-orange pl-ethos-4">
        <h1 className="mb-ethos-2 text-ethos-lg font-bold text-ethos-ink sm:text-ethos-title">
          Estudantes Matriculados
        </h1>
      </header>

      {isLoading ? (
        <section
          role="status"
          aria-live="polite"
          className="rounded-ethos-md border border-dashed border-ethos-neutral-line bg-ethos-surface-muted px-ethos-6 py-ethos-10 text-center text-ethos-text"
        >
          Carregando estudantes do sistema Ethos...
        </section>
      ) : errorMessage !== null ? (
        <section
          role="alert"
          aria-live="assertive"
          className="rounded-ethos-md border border-ethos-danger-line bg-ethos-danger-bg p-ethos-6 text-ethos-danger-text"
        >
          <strong>Erro ao carregar estudantes:</strong> {errorMessage}
        </section>
      ) : students.length === 0 ? (
        <section
          role="status"
          aria-live="polite"
          className="rounded-ethos-md border border-ethos-line bg-ethos-surface-muted px-ethos-6 py-ethos-10 text-center text-ethos-neutral-text"
        >
          Nenhum estudante cadastrado no momento.
        </section>
      ) : (
        <section aria-label="Lista de estudantes">
          <div className="overflow-x-auto rounded-ethos-md border border-ethos-line border-t-4 border-t-ethos-orange bg-ethos-surface shadow-ethos-card">
            <table
              aria-label="Estudantes matriculados"
              className="w-full min-w-0 table-fixed border-collapse text-left sm:min-w-ethos-table sm:table-auto"
            >
              <thead className="bg-ethos-orange-soft">
                <tr>
                  <th
                    scope="col"
                    className="px-ethos-2 py-ethos-2 text-left text-ethos-2xs font-semibold text-ethos-orange-strong sm:px-ethos-5 sm:py-ethos-3 sm:text-ethos-sm"
                  >
                    Nome
                  </th>
                  <th
                    scope="col"
                    className="px-ethos-2 py-ethos-2 text-left text-ethos-2xs font-semibold text-ethos-orange-strong sm:px-ethos-5 sm:py-ethos-3 sm:text-ethos-sm"
                  >
                    Matrícula
                  </th>
                  <th
                    scope="col"
                    className="px-ethos-2 py-ethos-2 text-left text-ethos-2xs font-semibold text-ethos-orange-strong sm:px-ethos-5 sm:py-ethos-3 sm:text-ethos-sm"
                  >
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <StudentRow key={student.id} student={student} />
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>
  );
}
