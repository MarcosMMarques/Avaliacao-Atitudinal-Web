import type { AlertLevel, ClassSeries, StudentStatus } from "../../types/domain";

export type StudentFormValues = {
  readonly userId: string;
  readonly classGroupId: string;
  readonly name: string;
  readonly email: string;
  readonly registration: string;
  readonly className: string;
  readonly classSeries: ClassSeries | "";
  readonly status: StudentStatus | "";
  readonly alertLevel: AlertLevel | "";
  readonly active: boolean;
};

export type StudentMutationInput = Omit<StudentFormValues, "classSeries" | "status" | "alertLevel"> & {
  readonly classSeries: ClassSeries;
  readonly status: StudentStatus;
  readonly alertLevel: AlertLevel;
};

export type StudentActionState = {
  readonly values: StudentFormValues;
  readonly message?: string;
  readonly fieldErrors?: Readonly<Record<string, readonly string[]>>;
};

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CLASS_SERIES = ["A", "B", "C", "D"] as const;
const STUDENT_STATUSES = ["active", "in_monitoring", "transferred", "inactive"] as const;
const ALERT_LEVELS = ["NORMAL", "ATENCAO", "PRIORITARIO"] as const;

function text(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export function valuesFromFormData(formData: FormData): StudentFormValues {
  const classSeries = text(formData, "classSeries");
  const status = text(formData, "status");
  const alertLevel = text(formData, "alertLevel");

  return {
    userId: text(formData, "userId"),
    classGroupId: text(formData, "classGroupId"),
    name: text(formData, "name"),
    email: text(formData, "email").toLowerCase(),
    registration: text(formData, "registration"),
    className: text(formData, "className"),
    classSeries: CLASS_SERIES.includes(classSeries as ClassSeries) ? (classSeries as ClassSeries) : "",
    status: STUDENT_STATUSES.includes(status as StudentStatus) ? (status as StudentStatus) : "",
    alertLevel: ALERT_LEVELS.includes(alertLevel as AlertLevel) ? (alertLevel as AlertLevel) : "",
    active: formData.get("active") === "on",
  };
}

export function validateStudentValues(values: StudentFormValues): {
  readonly input?: StudentMutationInput;
  readonly fieldErrors?: Readonly<Record<string, readonly string[]>>;
} {
  const errors: Record<string, string[]> = {};
  const addError = (field: string, message: string) => {
    errors[field] = [...(errors[field] ?? []), message];
  };

  if (!UUID_PATTERN.test(values.userId)) addError("userId", "Informe um UUID de usuário válido.");
  if (!UUID_PATTERN.test(values.classGroupId)) addError("classGroupId", "Informe um UUID de turma válido.");
  if (values.name.length < 2 || values.name.length > 150) addError("name", "O nome deve ter entre 2 e 150 caracteres.");
  if (!EMAIL_PATTERN.test(values.email) || values.email.length > 254) addError("email", "Informe um e-mail válido.");
  if (!values.registration || values.registration.length > 50) addError("registration", "Informe uma matrícula com até 50 caracteres.");
  if (!values.className || values.className.length > 100) addError("className", "Informe uma turma com até 100 caracteres.");
  if (!values.classSeries) addError("classSeries", "Selecione a série.");
  if (!values.status) addError("status", "Selecione o status.");
  if (!values.alertLevel) addError("alertLevel", "Selecione o nível de alerta.");

  if (Object.keys(errors).length > 0 || !values.classSeries || !values.status || !values.alertLevel) {
    return { fieldErrors: errors };
  }

  return { input: { ...values, classSeries: values.classSeries, status: values.status, alertLevel: values.alertLevel } };
}
