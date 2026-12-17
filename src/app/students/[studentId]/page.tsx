import { notFound } from "next/navigation";
import Link from "next/link";
import { DeleteStudentForm } from "../../../components/students/delete-student-form";
import { cn } from "../../../lib/utils/cn";
import { getStudent } from "../../../lib/data";
import type { AlertLevel, StudentStatus } from "../../../types/domain";
import { deleteStudentAction } from "../actions";

type StudentDetailsPageProps = {
  readonly params: Promise<{ readonly studentId: string }>;
};

const STATUS_LABELS: Readonly<Record<StudentStatus, string>> = {
  active: "Ativo",
  in_monitoring: "Monitoramento",
  transferred: "Transferido",
  inactive: "Inativo",
};

const STATUS_STYLES: Readonly<Record<StudentStatus, string>> = {
  active: "border-ethos-success-line bg-ethos-success-bg text-ethos-success-text",
  in_monitoring: "border-ethos-monitor-line bg-ethos-monitor-bg text-ethos-monitor-text",
  transferred: "border-ethos-info-line bg-ethos-info-bg text-ethos-info-text",
  inactive: "border-ethos-neutral-line bg-ethos-neutral-bg text-ethos-neutral-text",
};

const ALERT_LABELS: Readonly<Record<AlertLevel, string>> = {
  NORMAL: "Normal",
  ATENCAO: "Atenção",
  PRIORITARIO: "Prioritário",
};

export default async function StudentDetailsPage({
  params,
}: StudentDetailsPageProps): Promise<React.ReactElement> {
  const { studentId } = await params;
  const student = await getStudent(studentId);

  if (!student) notFound();

  const statusLabel = STATUS_LABELS[student.status];
  const deleteAction = deleteStudentAction.bind(null, student.id);

  return (
    <main className="mx-auto max-w-ethos-details px-ethos-4 py-ethos-6 font-ethos text-ethos-ink sm:px-ethos-5 sm:py-ethos-8 md:px-ethos-6">
      <article className="overflow-hidden rounded-ethos-lg border border-ethos-line bg-ethos-surface shadow-ethos-card">
        <header className="border-l-4 border-l-ethos-orange bg-ethos-orange-soft px-ethos-4 py-ethos-5 sm:px-ethos-6 sm:py-ethos-6">
          <p className="mb-ethos-2 text-ethos-2xs font-bold uppercase tracking-widest text-ethos-orange-strong">
            Perfil do estudante
          </p>
          <div className="flex flex-col gap-ethos-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <h1 className="break-words text-ethos-lg font-bold sm:text-ethos-title">
                {student.name}
              </h1>
              <p className="mt-ethos-1 break-all text-ethos-sm text-ethos-muted">
                {student.email}
              </p>
            </div>
            <span
              role="status"
              aria-label={`Status da matrícula: ${statusLabel}`}
              className={cn(
                "inline-flex w-fit shrink-0 rounded-ethos-pill border px-ethos-3 py-ethos-1 text-ethos-xs font-semibold",
                STATUS_STYLES[student.status],
              )}
            >
              {statusLabel}
            </span>
          </div>
        </header>

        <dl className="grid grid-cols-1 gap-ethos-3 p-ethos-4 sm:grid-cols-2 sm:gap-ethos-4 sm:p-ethos-6 lg:grid-cols-3">
          <div className="min-w-0 rounded-ethos-sm border border-ethos-line bg-ethos-surface p-ethos-3">
            <dt className="text-ethos-2xs font-semibold uppercase tracking-wide text-ethos-muted">
              ID do estudante
            </dt>
            <dd className="mt-ethos-1 break-all font-mono text-ethos-xs text-ethos-ink">
              {student.id}
            </dd>
          </div>
          <div className="rounded-ethos-sm border border-ethos-line bg-ethos-surface p-ethos-3">
            <dt className="text-ethos-2xs font-semibold uppercase tracking-wide text-ethos-muted">
              Matrícula
            </dt>
            <dd className="mt-ethos-1 text-ethos-base font-semibold text-ethos-ink">
              {student.registration}
            </dd>
          </div>
          <div className="rounded-ethos-sm border border-ethos-line bg-ethos-surface p-ethos-3">
            <dt className="text-ethos-2xs font-semibold uppercase tracking-wide text-ethos-muted">
              Turma · Série
            </dt>
            <dd className="mt-ethos-1 text-ethos-base text-ethos-ink">
              {student.className} · Série {student.classSeries}
            </dd>
          </div>
          <div className="rounded-ethos-sm border border-ethos-line bg-ethos-surface p-ethos-3">
            <dt className="text-ethos-2xs font-semibold uppercase tracking-wide text-ethos-muted">
              Alerta atitudinal
            </dt>
            <dd className="mt-ethos-1 text-ethos-base text-ethos-ink">
              {ALERT_LABELS[student.alertLevel]}
            </dd>
          </div>
          <div className="rounded-ethos-sm border border-ethos-line bg-ethos-surface p-ethos-3">
            <dt className="text-ethos-2xs font-semibold uppercase tracking-wide text-ethos-muted">
              Conta ativa
            </dt>
            <dd className="mt-ethos-1 text-ethos-base text-ethos-ink">
              {student.active ? "Sim" : "Não"}
            </dd>
          </div>
          <div className="min-w-0 rounded-ethos-sm border border-ethos-line bg-ethos-surface p-ethos-3">
            <dt className="text-ethos-2xs font-semibold uppercase tracking-wide text-ethos-muted">
              Cadastrado em
            </dt>
            <dd className="mt-ethos-1 break-all text-ethos-xs text-ethos-ink sm:text-ethos-sm">
              {student.createdAt}
            </dd>
          </div>
          <div className="min-w-0 rounded-ethos-sm border border-ethos-line bg-ethos-surface p-ethos-3">
            <dt className="text-ethos-2xs font-semibold uppercase tracking-wide text-ethos-muted">
              Atualizado em
            </dt>
            <dd className="mt-ethos-1 break-all text-ethos-xs text-ethos-ink sm:text-ethos-sm">
              {student.updatedAt}
            </dd>
          </div>
        </dl>
        <footer className="flex flex-wrap items-center gap-ethos-3 border-t border-ethos-line bg-ethos-surface-muted px-ethos-4 py-ethos-4 sm:px-ethos-6">
          <Link href={`/students/${student.id}/edit`} className="rounded-ethos-sm bg-ethos-orange px-ethos-4 py-ethos-2 text-ethos-sm font-semibold text-ethos-ink no-underline hover:bg-ethos-orange-strong hover:text-ethos-surface">
            Editar estudante
          </Link>
          <DeleteStudentForm action={deleteAction} studentName={student.name} />
        </footer>
      </article>
    </main>
  );
}
