import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AppNavbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <h1 className="text-lg font-semibold text-slate-900">
        Gestion de bibliothèque
      </h1>

      <Button nativeButton={false} render={<Link href="/login" />}>
        Se connecter
      </Button>
    </header>
  );
}