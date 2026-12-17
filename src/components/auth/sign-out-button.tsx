"use client";

import { useFormStatus } from "react-dom";
import { signOut } from "@/lib/actions/auth";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-ethos-sm border border-ethos-line bg-ethos-surface px-ethos-3 py-ethos-2 text-ethos-sm font-semibold text-ethos-text transition-colors hover:border-ethos-orange hover:bg-ethos-orange-soft hover:text-ethos-orange-strong disabled:cursor-wait disabled:opacity-60"
    >
      {pending ? "Saindo..." : "Sair"}
    </button>
  );
}

export function SignOutButton() {
  return (
    <form action={signOut}>
      <SubmitButton />
    </form>
  );
}
