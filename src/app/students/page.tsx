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
      style={{
        maxWidth: "1120px",
        margin: "0 auto",
        padding: "32px 20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: "#0F172A",
      }}
    >
      <header
        style={{
          marginBottom: "28px",
          borderLeft: "4px solid #DC9750",
          paddingLeft: "16px",
        }}
      >
        <h1
          style={{
            margin: "0 0 8px 0",
            fontSize: "28px",
            fontWeight: 700,
            color: "#0F172A",
          }}
        >
          Estudantes Matriculados
        </h1>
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
        <section aria-label="Lista de estudantes">
          <div
            style={{
              overflowX: "auto",
              backgroundColor: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderTop: "3px solid #DC9750",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
            }}
          >
            <table
              aria-label="Estudantes matriculados"
              style={{
                width: "100%",
                minWidth: "560px",
                borderCollapse: "collapse",
                textAlign: "left",
              }}
            >
              <thead style={{ backgroundColor: "#FFF8F1" }}>
                <tr>
                  <th
                    scope="col"
                    style={{ padding: "13px 20px", color: "#8A5524", fontSize: "13px" }}
                  >
                    Nome
                  </th>
                  <th
                    scope="col"
                    style={{ padding: "13px 20px", color: "#8A5524", fontSize: "13px" }}
                  >
                    Matrícula
                  </th>
                  <th
                    scope="col"
                    style={{ padding: "13px 20px", color: "#8A5524", fontSize: "13px" }}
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
