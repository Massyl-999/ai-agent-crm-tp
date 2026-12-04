"use client";

import { CopilotSidebar } from "@copilotkit/react-core/v2";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-4xl">
        <p className="mb-2 text-sm font-medium text-blue-600">
          Tableau de bord
        </p>

        <h2 className="text-3xl font-bold text-slate-900">
          Bienvenue dans Library CRM
        </h2>

        <p className="mt-3 max-w-2xl text-slate-600">
          Cette application permet de gérer les livres, les lecteurs et les
          emprunts. Plus tard, un agent IA pourra aider les utilisateurs selon
          leurs autorisations.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <article className="rounded-lg border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Livres</p>
            <p className="mt-2 text-3xl font-bold">0</p>
          </article>

          <article className="rounded-lg border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Lecteurs</p>
            <p className="mt-2 text-3xl font-bold">0</p>
          </article>

          <article className="rounded-lg border bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Emprunts actifs</p>
            <p className="mt-2 text-3xl font-bold">0</p>
          </article>
        </div>

        <Button className="mt-8">Ajouter un livre</Button>
      </section>

      <CopilotSidebar />
    </>
  );
}