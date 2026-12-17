import { notFound } from "next/navigation";
import { StudentForm } from "../../../../components/students/student-form";
import { getStudent } from "../../../../lib/data";
import type { StudentFormValues } from "../../../../lib/validation/student";
import { updateStudentAction } from "../../actions";

type EditStudentPageProps = { readonly params: Promise<{ readonly studentId: string }> };

export default async function EditStudentPage({ params }: EditStudentPageProps) {
  const { studentId } = await params;
  const student = await getStudent(studentId);
  if (!student) notFound();

  const initialValues: StudentFormValues = {
    userId: student.userId,
    classGroupId: student.classGroupId,
    name: student.name,
    email: student.email,
    registration: student.registration,
    className: student.className,
    classSeries: student.classSeries,
    status: student.status,
    alertLevel: student.alertLevel,
    active: student.active,
  };
  const action = updateStudentAction.bind(null, student.id);

  return (
    <main className="mx-auto max-w-ethos-details px-ethos-4 py-ethos-6 font-ethos text-ethos-ink sm:px-ethos-5 sm:py-ethos-8 md:px-ethos-6">
      <section className="rounded-ethos-lg border border-ethos-line bg-ethos-surface p-ethos-4 shadow-ethos-card sm:p-ethos-6">
        <header className="mb-ethos-6 border-l-4 border-ethos-orange pl-ethos-4">
          <p className="text-ethos-2xs font-bold uppercase tracking-widest text-ethos-orange-strong">Cadastro existente</p>
          <h1 className="mt-ethos-1 text-ethos-title font-bold">Editar estudante</h1>
        </header>
        <StudentForm action={action} initialValues={initialValues} submitLabel="Salvar alterações" cancelHref={`/students/${student.id}`} />
      </section>
    </main>
  );
}

