import Link from "next/link";

export default function StudentNotFound(): React.ReactElement {
  return (
    <main style={{ maxWidth: "760px", margin: "0 auto", padding: "48px 20px" }}>
      <h1>Estudante não encontrado</h1>
      <p>Não encontramos um estudante com esse identificador.</p>
      <Link href="/students">Voltar para a lista de estudantes</Link>
    </main>
  );
}
