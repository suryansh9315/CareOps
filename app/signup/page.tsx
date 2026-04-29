"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { SignupForm } from "@/components/forms/signup-form";
import { Card, CardContent } from "@/components/ui/card";
import { useAuthStore } from "@/store/auth-store";

export default function SignupPage() {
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
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950">Create a CareOps account</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">Set up evaluator or care team access for the operations workspace.</p>
        </div>
        <Card>
          <CardContent>
            <SignupForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
