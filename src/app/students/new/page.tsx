import { randomUUID } from "node:crypto";
import Link from "next/link";
import { StudentForm } from "../../../components/students/student-form";
import type { StudentFormValues } from "../../../lib/validation/student";
import { createStudentAction } from "../actions";

export const dynamic = "force-dynamic";

export default function NewStudentPage() {
  const initialValues: StudentFormValues = {
    userId: randomUUID(),
    classGroupId: "",
    name: "",
    email: "",
    registration: "",
    className: "",
    classSeries: "",
    status: "active",
    alertLevel: "NORMAL",
    active: true,
  };

  return (
    <main className="mx-auto max-w-ethos-details px-ethos-4 py-ethos-6 font-ethos text-ethos-ink sm:px-ethos-5 sm:py-ethos-8 md:px-ethos-6">
      <Link href="/students" className="text-ethos-orange-strong hover:underline">← Voltar para estudantes</Link>
      <section className="mt-ethos-5 rounded-ethos-lg border border-ethos-line bg-ethos-surface p-ethos-4 shadow-ethos-card sm:p-ethos-6">
        <header className="mb-ethos-6 border-l-4 border-ethos-orange pl-ethos-4">
          <p className="text-ethos-2xs font-bold uppercase tracking-widest text-ethos-orange-strong">Novo cadastro</p>
          <h1 className="mt-ethos-1 text-ethos-title font-bold">Cadastrar estudante</h1>
        </header>
        <StudentForm action={createStudentAction} initialValues={initialValues} submitLabel="Cadastrar estudante" cancelHref="/students" />
      </section>
    </main>
  );
}
