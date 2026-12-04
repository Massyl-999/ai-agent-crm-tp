"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function AuthControls() {
  const router = useRouter();
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    setUsername(sessionStorage.getItem("username"));
  }, []);

  function handleLogout() {
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");
    sessionStorage.removeItem("username");

    setUsername(null);
    router.push("/login");
  }

  if (!username) {
    return (
      <Button nativeButton={false} render={<Link href="/login" />}>
        Se connecter
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-slate-600">
        Connecté : <strong>{username}</strong>
      </span>

      <Button variant="outline" onClick={handleLogout}>
        Se déconnecter
      </Button>
    </div>
  );
}