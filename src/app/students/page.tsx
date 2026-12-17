import type { ReactElement } from "react";
import Link from "next/link";
import { StudentRow } from "../../components/students/student-row";
import { listStudents } from "../../lib/data";

export default async function StudentsPage(): Promise<ReactElement> {
  const students = await listStudents();

  return (
    <main
      aria-label="Página de listagem de estudantes do sistema Ethos"
      className="mx-auto max-w-ethos px-ethos-4 py-ethos-6 font-ethos text-ethos-ink sm:px-ethos-5 sm:py-ethos-8 md:px-ethos-6 lg:px-ethos-8"
    >
      <header className="mb-ethos-6 flex flex-col gap-ethos-4 border-l-4 border-ethos-orange pl-ethos-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-ethos-lg font-bold text-ethos-ink sm:text-ethos-title">Estudantes Matriculados</h1>
        <Link href="/students/new" className="w-fit rounded-ethos-sm bg-ethos-orange px-ethos-4 py-ethos-2 text-ethos-sm font-semibold text-ethos-ink no-underline hover:bg-ethos-orange-strong hover:text-ethos-surface">
          Cadastrar estudante
        </Link>
      </header>

      {students.length === 0 ? (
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
