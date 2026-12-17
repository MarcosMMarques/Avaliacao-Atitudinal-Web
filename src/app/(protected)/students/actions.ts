"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAuthenticatedUser } from "@/lib/auth";
import { createStudent, deleteStudent, StudentDataError, updateStudent } from "@/lib/data";
import {
  type StudentActionState,
  validateStudentValues,
  valuesFromFormData,
} from "@/lib/validation/student";

function mutationError(error: unknown, values: StudentActionState["values"]): StudentActionState {
  if (error instanceof StudentDataError && error.code === "23505") {
    return { values, message: "Já existe um estudante com este e-mail ou matrícula." };
  }

  return {
    values,
    message: error instanceof Error ? error.message : "Ocorreu um erro inesperado. Tente novamente.",
  };
}

export async function createStudentAction(
  _previousState: StudentActionState,
  formData: FormData,
): Promise<StudentActionState> {
  await requireAuthenticatedUser();
  const values = valuesFromFormData(formData);
  const validation = validateStudentValues(values);
  if (!validation.input) return { values, fieldErrors: validation.fieldErrors, message: "Revise os campos destacados." };

  let studentId: string;
  try {
    studentId = (await createStudent(validation.input)).id;
  } catch (error) {
    return mutationError(error, values);
  }

  revalidatePath("/students");
  redirect(`/students/${studentId}`);
}

export async function updateStudentAction(
  studentId: string,
  _previousState: StudentActionState,
  formData: FormData,
): Promise<StudentActionState> {
  await requireAuthenticatedUser();
  const values = valuesFromFormData(formData);
  const validation = validateStudentValues(values);
  if (!validation.input) return { values, fieldErrors: validation.fieldErrors, message: "Revise os campos destacados." };

  try {
    await updateStudent(studentId, validation.input);
  } catch (error) {
    return mutationError(error, values);
  }

  revalidatePath("/students");
  revalidatePath(`/students/${studentId}`);
  redirect(`/students/${studentId}`);
}

export async function deleteStudentAction(studentId: string, _formData: FormData): Promise<void> {
  await requireAuthenticatedUser();
  await deleteStudent(studentId);
  revalidatePath("/students");
  redirect("/students");
}
