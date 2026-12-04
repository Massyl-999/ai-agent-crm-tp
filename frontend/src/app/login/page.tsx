import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-md rounded-lg border bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">Connexion</h2>

      <p className="mt-2 text-sm text-slate-600">
        Cette page est fictive pour le moment. L’authentification JWT sera
        ajoutée avec Django.
      </p>

      <form className="mt-6 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            placeholder="nom@example.com"
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium">
            Mot de passe
          </label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            className="w-full rounded-md border px-3 py-2"
          />
        </div>

        <Button type="button" className="w-full">
          Se connecter
        </Button>
      </form>
    </section>
  );
}