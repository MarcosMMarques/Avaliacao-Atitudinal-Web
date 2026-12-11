import { notFound } from "next/navigation";
import { getStudent } from "../../../lib/data";

type StudentDetailsPageProps = {
  readonly params: Promise<{ readonly studentId: string }>;
};

export default async function StudentDetailsPage({
  params,
}: StudentDetailsPageProps): Promise<React.ReactElement> {
  const { studentId } = await params;
  const student = await getStudent(studentId);

  if (!student) notFound();

  return (
    <main className="mx-auto max-w-ethos-details px-ethos-4 py-ethos-6 font-ethos text-ethos-ink sm:px-ethos-5 sm:py-ethos-8 md:px-ethos-6">
      <article className="mt-ethos-5 rounded-ethos-md border border-ethos-line bg-ethos-surface p-ethos-4 shadow-ethos-card sm:p-ethos-6">
        <h1 className="mb-ethos-1 text-ethos-lg font-bold sm:text-ethos-title">{student.name}</h1>
        <p className="mb-ethos-6 text-ethos-muted">{student.email}</p>
        <dl className="grid grid-cols-1 gap-ethos-4 sm:grid-cols-2 sm:gap-ethos-5 md:gap-ethos-6 lg:grid-cols-3">
          <div>
            <dt className="text-ethos-sm font-semibold text-ethos-muted">Matrícula</dt>
            <dd className="mt-ethos-1 text-ethos-base text-ethos-ink">{student.registration}</dd>
          </div>
          <div>
            <dt className="text-ethos-sm font-semibold text-ethos-muted">Turma</dt>
            <dd className="mt-ethos-1 text-ethos-base text-ethos-ink">{student.className} · Série {student.classSeries}</dd>
          </div>
          <div>
            <dt className="text-ethos-sm font-semibold text-ethos-muted">Status</dt>
            <dd className="mt-ethos-1 text-ethos-base text-ethos-ink">{student.status}</dd>
          </div>
          <div>
            <dt className="text-ethos-sm font-semibold text-ethos-muted">Alerta atitudinal</dt>
            <dd className="mt-ethos-1 text-ethos-base text-ethos-ink">{student.alertLevel}</dd>
          </div>
          <div>
            <dt className="text-ethos-sm font-semibold text-ethos-muted">Ativo</dt>
            <dd className="mt-ethos-1 text-ethos-base text-ethos-ink">{student.active ? "Sim" : "Não"}</dd>
          </div>
          <div>
            <dt className="text-ethos-sm font-semibold text-ethos-muted">Cadastrado em</dt>
            <dd className="mt-ethos-1 break-all text-ethos-base text-ethos-ink">{student.createdAt}</dd>
          </div>
          <div>
            <dt className="text-ethos-sm font-semibold text-ethos-muted">Atualizado em</dt>
            <dd className="mt-ethos-1 break-all text-ethos-base text-ethos-ink">{student.updatedAt}</dd>
          </div>
        </dl>
      </article>
    </main>
  );
}
