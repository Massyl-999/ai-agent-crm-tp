"use client";

import { useState } from "react";
import { CopilotSidebar } from "@copilotkit/react-core/v2";
import { Button } from "@/components/ui/button";

type CounterAction = "increment" | "decrement";

export default function HomePage() {
  const [count, setCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function updateCounter(action: CounterAction) {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/counter/${action}`, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("La communication avec le serveur a échoué.");
      }

      const data: { delta: number } = await response.json();

      setCount((previousCount) => previousCount + data.delta);
    } catch {
      setError(
        "Impossible de communiquer avec FastAPI. Vérifie que le serveur FastAPI est démarré."
      );
    } finally {
      setIsLoading(false);
    }
  }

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

        <section className="mt-8 rounded-lg border bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">
            Compteur FastAPI
          </h3>

          <p className="mt-2 text-slate-600">
            Les boutons appellent Next.js, qui appelle ensuite FastAPI.
          </p>

          <p className="my-6 text-5xl font-bold text-blue-600">{count}</p>

          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              disabled={isLoading}
              onClick={() => updateCounter("decrement")}
            >
              − Diminuer
            </Button>

            <Button
              disabled={isLoading}
              onClick={() => updateCounter("increment")}
            >
              + Augmenter
            </Button>
          </div>

          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        </section>
      </section>

      <CopilotSidebar />
    </>
  );
}