"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { StudentCard } from "../../components/students/student-card";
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
      style={{
        maxWidth: "1120px",
        margin: "0 auto",
        padding: "32px 20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: "#0F172A",
      }}
    >
      <header style={{ marginBottom: "28px" }}>
        <p
          style={{
            margin: 0,
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#475569",
          }}
        >
          Ethos · Avaliação Atitudinal Formativa
        </p>
        <h1
          style={{
            margin: "6px 0 8px 0",
            fontSize: "28px",
            fontWeight: 700,
            color: "#0F172A",
          }}
        >
          Estudantes Matriculados
        </h1>
        <p style={{ margin: 0, fontSize: "15px", color: "#475569" }}>
          Acompanhamento formativo por dimensões atitudinais, séries A a D e
          sinais de alerta precoce.
        </p>
      </header>

      {isLoading ? (
        <section
          role="status"
          aria-live="polite"
          style={{
            padding: "40px 24px",
            textAlign: "center",
            backgroundColor: "#F8FAFC",
            border: "1px dashed #CBD5E1",
            borderRadius: "12px",
            color: "#334155",
          }}
        >
          Carregando estudantes do sistema Ethos...
        </section>
      ) : errorMessage !== null ? (
        <section
          role="alert"
          aria-live="assertive"
          style={{
            padding: "24px",
            backgroundColor: "#FEF2F2",
            border: "1px solid #FECACA",
            borderRadius: "12px",
            color: "#991B1B",
          }}
        >
          <strong>Erro ao carregar estudantes:</strong> {errorMessage}
        </section>
      ) : students.length === 0 ? (
        <section
          role="status"
          aria-live="polite"
          style={{
            padding: "40px 24px",
            textAlign: "center",
            backgroundColor: "#F8FAFC",
            border: "1px solid #E2E8F0",
            borderRadius: "12px",
            color: "#475569",
          }}
        >
          Nenhum estudante cadastrado no momento.
        </section>
      ) : (
        <section aria-label="Lista de cartões de estudantes">
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
              gap: "16px",
            }}
          >
            {students.map((student) => (
              <li key={student.id} style={{ minWidth: 0 }}>
                <Link
                  href={`/students/${student.id}`}
                  aria-label={`Ver detalhes de ${student.name}`}
                  style={{ display: "block", color: "inherit", textDecoration: "none" }}
                >
                  <StudentCard student={student} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
