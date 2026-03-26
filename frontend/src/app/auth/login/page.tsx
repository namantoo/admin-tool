"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/context/AuthContext";
import { APP_CONFIG } from "@/config/app";
import { AxiosError } from "axios";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "At least 6 characters"),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const { login } = useAuth();
  const [serverError, setServerError] = useState("");

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setServerError("");
    try {
      await login(data.email, data.password);
    } catch (err) {
      const e = err as AxiosError<{ error: string }>;
      setServerError(e.response?.data?.error ?? "Invalid credentials.");
    }
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: "var(--cream)" }}
    >
      {/* Left panel */}
      <div
        className="hidden lg:flex flex-col justify-between w-64 px-8 py-10 shrink-0"
        style={{ borderRight: "1px solid var(--border)" }}
      >
        <div>
          <p className="font-display font-semibold text-[var(--ink)]">{APP_CONFIG.name}</p>
          <p className="text-xs text-[var(--ink-muted)] mt-1">{APP_CONFIG.tagline}</p>
        </div>
        <p className="text-xs text-[var(--ink-faint)]">{APP_CONFIG.location}</p>
      </div>

      {/* Main */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-sm">

          {/* Mobile logo */}
          <div className="lg:hidden mb-10">
            <p className="font-display font-semibold text-[var(--ink)] text-lg">{APP_CONFIG.name}</p>
          </div>

          <div className="mb-8">
            <span className="label-rouge">
              <span className="text-[var(--rouge)] mr-1.5">•</span>
              Sign in
            </span>
            <h1 className="font-display font-bold text-[var(--ink)] text-3xl mt-3 leading-tight">
              Welcome back.
            </h1>
            <p className="text-[var(--ink-muted)] text-sm mt-2">
              Enter your credentials to access the dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs text-[var(--ink-muted)] uppercase tracking-widest mb-1.5">
                Email
              </label>
              <input
                type="email"
                autoComplete="email"
                placeholder="admin@example.com"
                {...register("email")}
                className="input-field"
              />
              {errors.email && (
                <p className="text-xs text-[var(--rouge)] mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs text-[var(--ink-muted)] uppercase tracking-widest mb-1.5">
                Password
              </label>
              <input
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                {...register("password")}
                className="input-field"
              />
              {errors.password && (
                <p className="text-xs text-[var(--rouge)] mt-1">{errors.password.message}</p>
              )}
            </div>

            {serverError && (
              <p className="text-sm text-[var(--rouge)]">{serverError}</p>
            )}

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full mt-2">
              {isSubmitting ? "Signing in…" : "Sign in →"}
            </button>
          </form>

          <p className="text-xs text-[var(--ink-muted)] mt-6 text-center">
            No account?{" "}
            <Link href="/auth/register" className="text-[var(--ink)] underline underline-offset-2">
              Register here
            </Link>
          </p>

          <p className="text-xs text-[var(--ink-faint)] mt-8 text-center">
            {APP_CONFIG.company}
          </p>
        </div>
      </div>
    </div>
  );
}
