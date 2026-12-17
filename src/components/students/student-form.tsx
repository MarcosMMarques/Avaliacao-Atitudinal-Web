"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { StudentActionState, StudentFormValues } from "../../lib/validation/student";

type StudentFormProps = {
  readonly action: (state: StudentActionState, formData: FormData) => Promise<StudentActionState>;
  readonly initialValues: StudentFormValues;
  readonly submitLabel: string;
  readonly cancelHref: string;
};

const inputClassName =
  "mt-ethos-1 w-full rounded-ethos-sm border border-ethos-line bg-ethos-surface px-ethos-3 py-ethos-2 text-ethos-sm text-ethos-ink shadow-sm disabled:cursor-not-allowed disabled:bg-ethos-neutral-bg";

function FieldError({ state, name }: { readonly state: StudentActionState; readonly name: string }) {
  const messages = state.fieldErrors?.[name];
  if (!messages?.length) return null;
  return <p className="mt-ethos-1 text-ethos-xs text-ethos-danger-text">{messages[0]}</p>;
}

function SubmitButton({ label }: { readonly label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="cursor-pointer rounded-ethos-sm bg-ethos-orange px-ethos-5 py-ethos-2 font-semibold text-ethos-ink hover:bg-ethos-orange-strong hover:text-ethos-surface disabled:cursor-wait disabled:opacity-60"
    >
      {pending ? "Salvando…" : label}
    </button>
  );
}

export function StudentForm({ action, initialValues, submitLabel, cancelHref }: StudentFormProps) {
  const [state, formAction] = useActionState(action, { values: initialValues });
  const { values } = state;

  return (
    <form action={formAction} noValidate className="space-y-ethos-6">
      {state.message ? (
        <div role="alert" className="rounded-ethos-sm border border-ethos-danger-line bg-ethos-danger-bg px-ethos-4 py-ethos-3 text-ethos-sm text-ethos-danger-text">
          {state.message}
        </div>
      ) : null}

      <fieldset className="grid gap-ethos-4 sm:grid-cols-2">
        <legend className="col-span-full mb-ethos-2 text-ethos-lg font-semibold">Identificação</legend>
        <label className="text-ethos-sm font-semibold">
          Nome completo
          <input name="name" defaultValue={values.name} required maxLength={150} autoComplete="name" className={inputClassName} aria-invalid={Boolean(state.fieldErrors?.name)} />
          <FieldError state={state} name="name" />
        </label>
        <label className="text-ethos-sm font-semibold">
          E-mail
          <input name="email" type="email" defaultValue={values.email} required maxLength={254} autoComplete="email" className={inputClassName} aria-invalid={Boolean(state.fieldErrors?.email)} />
          <FieldError state={state} name="email" />
        </label>
        <label className="text-ethos-sm font-semibold">
          Matrícula
          <input name="registration" defaultValue={values.registration} required maxLength={50} className={inputClassName} aria-invalid={Boolean(state.fieldErrors?.registration)} />
          <FieldError state={state} name="registration" />
        </label>
        <label className="text-ethos-sm font-semibold">
          UUID do usuário
          <input name="userId" defaultValue={values.userId} required className={`${inputClassName} font-mono`} aria-invalid={Boolean(state.fieldErrors?.userId)} />
          <FieldError state={state} name="userId" />
        </label>
      </fieldset>

      <fieldset className="grid gap-ethos-4 sm:grid-cols-2">
        <legend className="col-span-full mb-ethos-2 text-ethos-lg font-semibold">Turma e acompanhamento</legend>
        <label className="text-ethos-sm font-semibold">
          Turma
          <input name="className" defaultValue={values.className} required maxLength={100} placeholder="Ex.: 7º ano" className={inputClassName} aria-invalid={Boolean(state.fieldErrors?.className)} />
          <FieldError state={state} name="className" />
        </label>
        <label className="text-ethos-sm font-semibold">
          Série
          <select name="classSeries" defaultValue={values.classSeries} required className={inputClassName} aria-invalid={Boolean(state.fieldErrors?.classSeries)}>
            <option value="">Selecione</option>
            <option value="A">A</option><option value="B">B</option><option value="C">C</option><option value="D">D</option>
          </select>
          <FieldError state={state} name="classSeries" />
        </label>
        <label className="text-ethos-sm font-semibold sm:col-span-2">
          UUID da turma
          <input name="classGroupId" defaultValue={values.classGroupId} required className={`${inputClassName} font-mono`} aria-invalid={Boolean(state.fieldErrors?.classGroupId)} />
          <FieldError state={state} name="classGroupId" />
        </label>
        <label className="text-ethos-sm font-semibold">
          Status
          <select name="status" defaultValue={values.status} required className={inputClassName} aria-invalid={Boolean(state.fieldErrors?.status)}>
            <option value="">Selecione</option>
            <option value="active">Ativo</option><option value="in_monitoring">Monitoramento</option><option value="transferred">Transferido</option><option value="inactive">Inativo</option>
          </select>
          <FieldError state={state} name="status" />
        </label>
        <label className="text-ethos-sm font-semibold">
          Nível de alerta
          <select name="alertLevel" defaultValue={values.alertLevel} required className={inputClassName} aria-invalid={Boolean(state.fieldErrors?.alertLevel)}>
            <option value="">Selecione</option>
            <option value="NORMAL">Normal</option><option value="ATENCAO">Atenção</option><option value="PRIORITARIO">Prioritário</option>
          </select>
          <FieldError state={state} name="alertLevel" />
        </label>
        <label className="flex items-center gap-ethos-2 text-ethos-sm font-semibold sm:col-span-2">
          <input name="active" type="checkbox" defaultChecked={values.active} className="size-4 accent-ethos-orange-strong" />
          Conta ativa
        </label>
      </fieldset>

      <div className="flex flex-wrap gap-ethos-3 border-t border-ethos-line pt-ethos-5">
        <SubmitButton label={submitLabel} />
        <Link href={cancelHref} className="rounded-ethos-sm border border-ethos-line px-ethos-5 py-ethos-2 font-semibold text-ethos-text no-underline hover:bg-ethos-neutral-bg">
          Cancelar
        </Link>
      </div>
    </form>
  );
}

