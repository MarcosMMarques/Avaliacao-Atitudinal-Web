"use client";

import { useFormStatus } from "react-dom";
import { signInWithGoogle } from "@/lib/actions/auth";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-ethos-sm border border-ethos-line bg-ethos-surface px-ethos-4 py-ethos-3 text-ethos-sm font-semibold text-ethos-ink transition-colors hover:border-ethos-orange hover:bg-ethos-orange-soft disabled:cursor-wait disabled:opacity-60"
    >
      {pending ? "Redirecionando..." : "Entrar com Google"}
    </button>
  );
}

export function GoogleSignInButton() {
  return (
    <form action={signInWithGoogle}>
      <SubmitButton />
    </form>
  );
}
