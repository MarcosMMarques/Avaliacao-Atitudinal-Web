import "server-only";

import type { Student } from "../../types/domain";
import type { TablesInsert, TablesUpdate } from "../../types/database.types";
import type { StudentMutationInput } from "../validation/student";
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

export class StudentDataError extends Error {
  constructor(
    message: string,
    readonly code?: string,
  ) {
    super(message);
    this.name = "StudentDataError";
  }
}

function toDatabaseValues(input: StudentMutationInput): TablesInsert<"students"> {
  return {
    user_id: input.userId,
    class_group_id: input.classGroupId,
    name: input.name,
    email: input.email,
    registration: input.registration,
    class_name: input.className,
    class_series: input.classSeries,
    status: input.status,
    alert_level: input.alertLevel,
    active: input.active,
  };
}

/** Cadastra um estudante e retorna o registro persistido. */
export async function createStudent(input: StudentMutationInput): Promise<Student> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .insert(toDatabaseValues(input))
    .select("*")
    .single();

  if (error) throw new StudentDataError(`Não foi possível cadastrar o estudante: ${error.message}`, error.code);
  return mapStudentRow(data);
}

/** Atualiza os dados editáveis de um estudante. */
export async function updateStudent(id: string, input: StudentMutationInput): Promise<Student> {
  const supabase = await createClient();
  const values: TablesUpdate<"students"> = {
    ...toDatabaseValues(input),
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await supabase
    .from("students")
    .update(values)
    .eq("id", id)
    .select("*")
    .maybeSingle();

  if (error) throw new StudentDataError(`Não foi possível atualizar o estudante: ${error.message}`, error.code);
  if (!data) throw new StudentDataError("Estudante não encontrado.", "NOT_FOUND");
  return mapStudentRow(data);
}

/** Exclui um estudante pelo UUID. */
export async function deleteStudent(id: string): Promise<void> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("students").delete().eq("id", id).select("id").maybeSingle();

  if (error) throw new StudentDataError(`Não foi possível excluir o estudante: ${error.message}`, error.code);
  if (!data) throw new StudentDataError("Estudante não encontrado.", "NOT_FOUND");
}
