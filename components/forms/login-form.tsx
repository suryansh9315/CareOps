"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { loginWithEmail } from "@/lib/auth";
import { firebaseConfigured } from "@/lib/firebase";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters.")
});

type LoginValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "demo@careops.dev", password: "Demo@123" }
  });

  async function onSubmit(values: LoginValues) {
    setSubmitError(null);
    try {
      await loginWithEmail(values.email, values.password);
      router.replace(params.get("next") || "/dashboard");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unable to sign in with those credentials.");
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      {!firebaseConfigured ? (
        <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm leading-5 text-amber-800">
          Firebase environment variables are missing. The protected UI can be reviewed with mock data, but email/password login needs a configured Firebase project.
        </div>
      ) : null}

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" autoComplete="email" placeholder="demo@careops.dev" {...register("email")} />
        {errors.email ? <p className="mt-1.5 text-sm text-red-600">{errors.email.message}</p> : null}
      </div>

      <div>
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" autoComplete="current-password" placeholder="Demo@123" {...register("password")} />
        {errors.password ? <p className="mt-1.5 text-sm text-red-600">{errors.password.message}</p> : null}
      </div>

      {submitError ? (
        <div className="flex gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      ) : null}

      <Button className="w-full" type="submit" disabled={isSubmitting || !firebaseConfigured}>
        {isSubmitting ? "Signing in..." : "Sign in"}
      </Button>

      <p className="text-center text-sm text-slate-500">
        New account?{" "}
        <Link className="font-medium text-slate-950 hover:text-accent-700" href="/signup">
          Create one
        </Link>
      </p>
    </form>
  );
}
