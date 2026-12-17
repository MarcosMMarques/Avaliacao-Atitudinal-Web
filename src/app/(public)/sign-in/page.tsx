import Image from "next/image";
import { redirect } from "next/navigation";
import projectLogo from "@/app/icon.jpg";
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { createClient } from "@/lib/supabase/server";

function errorMessage(error: string | undefined): string | undefined {
  if (!error) return undefined;
  if (error === "missing_code") return "O Google não retornou o código de autenticação.";
  return error;
}

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();

  if (data?.claims) {
    redirect("/students");
  }

  const params = await searchParams;
  const error = Array.isArray(params.error) ? params.error[0] : params.error;
  const message = errorMessage(error);

  return (
    <main className="flex min-h-screen items-center justify-center px-ethos-4 py-ethos-8">
      <section className="w-full max-w-ethos-message rounded-ethos-lg border border-ethos-line border-t-4 border-t-ethos-orange bg-ethos-surface p-ethos-6 shadow-ethos-panel sm:p-ethos-8">
        <div className="mb-ethos-6 flex items-center gap-ethos-3">
          <Image
            src={projectLogo}
            alt="Logo do Ethos"
            width={48}
            height={48}
            priority
            className="rounded-ethos-md object-cover"
          />
          <div>
            <p className="text-ethos-lg font-bold text-ethos-ink">Ethos</p>
            <p className="text-ethos-sm text-ethos-muted">Avaliação Atitudinal</p>
          </div>
        </div>
        <h1 className="text-ethos-title font-bold text-ethos-ink">Acessar o sistema</h1>
        <p className="mb-ethos-6 mt-ethos-2 text-ethos-sm leading-6 text-ethos-muted">
          Entre com sua conta Google para acessar o cadastro de estudantes.
        </p>
        {message ? (
          <div
            role="alert"
            className="mb-ethos-4 rounded-ethos-sm border border-ethos-danger-line bg-ethos-danger-bg px-ethos-4 py-ethos-3 text-ethos-sm text-ethos-danger-text"
          >
            {message}
          </div>
        ) : null}
        <GoogleSignInButton />
      </section>
    </main>
  );
}
