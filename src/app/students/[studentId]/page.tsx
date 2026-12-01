import Link from "next/link";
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
    <main style={{ maxWidth: "760px", margin: "0 auto", padding: "32px 20px", fontFamily: "system-ui, -apple-system, sans-serif", color: "#0F172A" }}>
      <Link href="/students" style={{ color: "#1D4ED8" }}>← Voltar para estudantes</Link>
      <article style={{ marginTop: "20px", padding: "24px", background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "12px", boxShadow: "0 1px 3px rgba(15, 23, 42, 0.06)" }}>
        <h1 style={{ margin: "0 0 6px", fontSize: "26px" }}>{student.name}</h1>
        <p style={{ margin: "0 0 24px", color: "#64748B" }}>{student.email}</p>
        <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "18px" }}>
          <div><dt>Matrícula</dt><dd>{student.registration}</dd></div>
          <div><dt>Turma</dt><dd>{student.className} · Série {student.classSeries}</dd></div>
          <div><dt>Status</dt><dd>{student.status}</dd></div>
          <div><dt>Alerta atitudinal</dt><dd>{student.alertLevel}</dd></div>
          <div><dt>Ativo</dt><dd>{student.active ? "Sim" : "Não"}</dd></div>
          <div><dt>Cadastrado em</dt><dd>{student.createdAt}</dd></div>
          <div><dt>Atualizado em</dt><dd>{student.updatedAt}</dd></div>
        </dl>
      </article>
    </main>
  );
}
