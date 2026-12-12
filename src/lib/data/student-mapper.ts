import {
  isClassSeries,
  isStudentStatus,
  type AlertLevel,
  type Student,
} from "../../types/domain";
import type { Tables } from "../../types/database.types";

/** Linha de estudante com o formato gerado a partir da tabela public.students. */
export type StudentDatabaseRow = Tables<"students">;

function toAlertLevel(value: string): AlertLevel {
  if (value === "NORMAL" || value === "ATENCAO" || value === "PRIORITARIO") {
    return value;
  }

  throw new Error(`Nível de alerta inválido recebido do banco: ${value}`);
}

/** Converte as colunas snake_case do PostgreSQL para o contrato Student da aplicação. */
export function mapStudentRow(row: StudentDatabaseRow): Student {
  if (!isClassSeries(row.class_series)) {
    throw new Error(`Série inválida recebida do banco: ${row.class_series}`);
  }

  if (!isStudentStatus(row.status)) {
    throw new Error(`Status inválido recebido do banco: ${row.status}`);
  }

  return {
    id: row.id,
    userId: row.user_id,
    classGroupId: row.class_group_id,
    name: row.name,
    email: row.email,
    registration: row.registration,
    className: row.class_name,
    classSeries: row.class_series,
    status: row.status,
    alertLevel: toAlertLevel(row.alert_level),
    active: row.active,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
