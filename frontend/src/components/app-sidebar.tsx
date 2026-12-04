import Link from "next/link";
import { BookOpen, House, Users } from "lucide-react";

const links = [
  { href: "/", label: "Accueil", icon: House },
  { href: "#livres", label: "Livres", icon: BookOpen },
  { href: "#lecteurs", label: "Lecteurs", icon: Users },
];

export function AppSidebar() {
  return (
    <aside className="hidden min-h-screen w-64 border-r bg-slate-950 p-5 text-slate-100 md:block">
      <Link href="/" className="mb-10 block text-xl font-bold">
        Library CRM
      </Link>

      <nav className="space-y-2">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="flex items-center gap-3 rounded-md px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}