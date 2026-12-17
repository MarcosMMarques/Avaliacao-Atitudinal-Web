import Image from "next/image";
import Link from "next/link";
import React from "react";
import projectLogo from "@/app/icon.jpg";
import { SignOutButton } from "@/components/auth/sign-out-button";

export default function StudentsLayout({
  children,
}: {
  readonly children: React.ReactNode;
}): React.ReactElement {
  return (
    <>
      <header
        className="border-b border-ethos-line bg-ethos-surface"
      >
        <div className="mx-auto flex min-h-16 max-w-ethos items-center justify-between gap-ethos-3 px-ethos-4 py-ethos-2 sm:px-ethos-5 md:px-ethos-6 lg:px-ethos-8">
          <Link
            href="/students"
            aria-label="Ethos — ir para a lista de estudantes"
            className="inline-flex items-center gap-ethos-3 text-inherit no-underline focus-visible:rounded-ethos-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ethos-orange-strong"
          >
            <Image
              src={projectLogo}
              alt="Logo do Ethos"
              width={40}
              height={40}
              priority
              className="rounded-ethos-md object-cover"
            />
            <span>
              <strong className="block text-ethos-lg font-bold">
                Ethos
              </strong>
              <span className="block text-ethos-sm text-ethos-muted">
                Avaliação Atitudinal
              </span>
            </span>
          </Link>
          <SignOutButton />
        </div>
      </header>
      {children}
    </>
  );
}
