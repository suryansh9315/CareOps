"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { signUpWithEmail } from "@/lib/auth";
import { firebaseConfigured } from "@/lib/firebase";

const signupSchema = z
  .object({
    email: z.string().email("Enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string().min(8, "Confirm your password.")
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords must match.",
    path: ["confirmPassword"]
  });

type SignupValues = z.infer<typeof signupSchema>;

export function SignupForm() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { email: "", password: "", confirmPassword: "" }
  });

  async function onSubmit(values: SignupValues) {
    setSubmitError(null);
    try {
      await signUpWithEmail(values.email, values.password);
      router.replace("/dashboard");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unable to create an account.");
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      {!firebaseConfigured ? (
        <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm leading-5 text-amber-800">
          Firebase environment variables are missing. Add them before creating demo accounts.
        </div>
      ) : null}

      <div>
        <Label htmlFor="email">Work email</Label>
        <Input id="email" autoComplete="email" placeholder="care.team@example.com" {...register("email")} />
        {errors.email ? <p className="mt-1.5 text-sm text-red-600">{errors.email.message}</p> : null}
      </div>

      <div>
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" autoComplete="new-password" placeholder="At least 8 characters" {...register("password")} />
        {errors.password ? <p className="mt-1.5 text-sm text-red-600">{errors.password.message}</p> : null}
      </div>

      <div>
        <Label htmlFor="confirmPassword">Confirm password</Label>
        <Input id="confirmPassword" type="password" autoComplete="new-password" placeholder="Re-enter password" {...register("confirmPassword")} />
        {errors.confirmPassword ? <p className="mt-1.5 text-sm text-red-600">{errors.confirmPassword.message}</p> : null}
      </div>

      {submitError ? (
        <div className="flex gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      ) : null}

      <Button className="w-full" type="submit" disabled={isSubmitting || !firebaseConfigured}>
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>

      <p className="text-center text-sm text-slate-500">
        Already have access?{" "}
        <Link className="font-medium text-slate-950 hover:text-accent-700" href="/login">
          Sign in
        </Link>
      </p>
    </form>
  );
}
