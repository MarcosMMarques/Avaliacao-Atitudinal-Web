import "server-only";

import type { Student } from "../../types/domain";
import { mapStudentRow } from "./student-mapper";
import { createClient } from "../supabase/server";

/** Lista estudantes do Supabase e adapta as linhas para o tipo de domínio Student. */
export async function listStudents(): Promise<Student[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("registration", { ascending: true });

  if (error) {
    throw new Error(`Não foi possível listar os estudantes: ${error.message}`);
  }

  return data.map(mapStudentRow);
}

/** Busca um estudante pelo UUID e retorna null se não houver correspondência. */
export async function getStudent(id: string): Promise<Student | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Não foi possível buscar o estudante: ${error.message}`);
  }

  return data ? mapStudentRow(data) : null;
}
