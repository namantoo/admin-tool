"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";
import { APP_CONFIG } from "@/config/app";
import { AxiosError } from "axios";

const schema = z.object({
  name:     z.string().min(2, "Name must be at least 2 characters"),
  email:    z.string().email("Invalid email"),
  password: z.string().min(6, "At least 6 characters"),
});
type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setServerError("");
    try {
      await authApi.register(data.name, data.email, data.password);
      setDone(true);
      setTimeout(() => router.push("/auth/login"), 2000);
    } catch (err) {
      const e = err as AxiosError<{ error: string }>;
      setServerError(e.response?.data?.error ?? "Registration failed.");
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: "var(--cream)" }}>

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

          <div className="lg:hidden mb-10">
            <p className="font-display font-semibold text-[var(--ink)] text-lg">{APP_CONFIG.name}</p>
          </div>

          {done ? (
            <div className="text-center space-y-3">
              <p className="font-display font-bold text-2xl text-[var(--ink)]">Account created.</p>
              <p className="text-[var(--ink-muted)] text-sm">Redirecting to login…</p>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <span className="label-rouge">
                  <span className="text-[var(--rouge)] mr-1.5">•</span>
                  Create account
                </span>
                <h1 className="font-display font-bold text-[var(--ink)] text-3xl mt-3 leading-tight">
                  Get started.
                </h1>
                <p className="text-[var(--ink-muted)] text-sm mt-2">
                  The first account registered becomes the admin.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-xs text-[var(--ink-muted)] uppercase tracking-widest mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    {...register("name")}
                    className="input-field"
                  />
                  {errors.name && (
                    <p className="text-xs text-[var(--rouge)] mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs text-[var(--ink-muted)] uppercase tracking-widest mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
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
                    autoComplete="new-password"
                    placeholder="Min. 6 characters"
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
                  {isSubmitting ? "Creating account…" : "Create account →"}
                </button>
              </form>

              <p className="text-xs text-[var(--ink-muted)] mt-6 text-center">
                Already have an account?{" "}
                <Link href="/auth/login" className="text-[var(--ink)] underline underline-offset-2">
                  Sign in
                </Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
