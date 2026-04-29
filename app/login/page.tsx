"use client";

import { Suspense, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoginForm } from "@/components/forms/login-form";
import { Card, CardContent } from "@/components/ui/card";
import { useAuthStore } from "@/store/auth-store";

export default function LoginPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    if (user) router.replace("/dashboard");
  }, [router, user]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-950 text-base font-semibold text-white">C</div>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950">Sign in to CareOps</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">Access care coordination, patient risk, and operations workflows.</p>
        </div>
        <Card>
          <CardContent>
            <Suspense fallback={null}>
              <LoginForm />
            </Suspense>
          </CardContent>
        </Card>
        <p className="mt-5 text-sm text-slate-500">Demo credentials: demo@careops.dev / Demo@123</p>
      </div>
    </main>
  );
}
