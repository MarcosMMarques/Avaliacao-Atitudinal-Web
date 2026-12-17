"use client";

import { useFormStatus } from "react-dom";

type DeleteStudentFormProps = {
  readonly action: (formData: FormData) => Promise<void>;
  readonly studentName: string;
};

function DeleteButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="cursor-pointer rounded-ethos-sm border border-ethos-danger-line bg-ethos-danger-bg px-ethos-4 py-ethos-2 text-ethos-sm font-semibold text-ethos-danger-text hover:border-ethos-danger-text disabled:cursor-wait disabled:opacity-60">
      {pending ? "Excluindo…" : "Excluir estudante"}
    </button>
  );
}

export function DeleteStudentForm({ action, studentName }: DeleteStudentFormProps) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(`Excluir permanentemente o cadastro de ${studentName}?`)) event.preventDefault();
      }}
    >
      <DeleteButton />
    </form>
  );
}

