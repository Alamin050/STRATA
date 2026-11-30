"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, KeyRound, Mail, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { ConsortiumPartner } from "@/types/oml";

const CONSORTIUM_PARTNERS: ConsortiumPartner[] = [
  "ND Western",
  "Aradel",
  "First E&P",
  "Waltersmith",
  "Petrolin",
];

const DEMO_ACCESS_CODE = "RAE-2026";

export default function LoginPage() {
  const router = useRouter();
  const [partner, setPartner] = useState<ConsortiumPartner>("ND Western");
  const [email, setEmail] = useState<string>("ops@ndwestern.com");
  const [accessCode, setAccessCode] = useState<string>(DEMO_ACCESS_CODE);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handlePartnerChange = (selected: ConsortiumPartner) => {
    setPartner(selected);
    const domainMap: Record<ConsortiumPartner, string> = {
      "ND Western": "ops@ndwestern.com",
      Aradel: "telemetry@aradel.com",
      "First E&P": "transition@first-ep.com",
      Waltersmith: "assets@waltersmithgroup.com",
      Petrolin: "desk@petrolin.com",
    };
    setEmail(domainMap[selected]);
    setError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    const trimmedCode = accessCode.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Enter a valid consortium partner email address");
      return;
    }

    if (trimmedCode.length < 4) {
      setError("Enter a partner access code of at least 4 characters");
      return;
    }

    setIsSubmitting(true);
    try {
      sessionStorage.setItem(
        "csync_session",
        JSON.stringify({
          partner,
          email: trimmedEmail,
          authenticatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Proceed even if sessionStorage is restricted
    }

    router.push("/dashboard");
  };

  return (
    <main className="relative flex min-h-screen flex-col justify-between bg-canvas survey-grid-bg">
      <header className="nav-liquid-glass sticky top-0 z-30">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-hairline-strong bg-card">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="1.5"
                  y="1.5"
                  width="11"
                  height="11"
                  rx="2"
                  stroke="var(--ink-primary)"
                  strokeWidth="1.4"
                />
                <circle cx="7" cy="7" r="2" fill="var(--accent)" />
              </svg>
            </div>
            <span className="text-[16px] font-medium tracking-tight text-ink-primary">
              C-Sync
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 font-mono text-[12px] text-ink-secondary tabular-nums sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-positive" />
              <span>Niger Delta grid · 12 active leases</span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <section className="mx-auto my-auto w-full max-w-[420px] px-6 py-12">
        <div className="rounded-[16px] bg-card p-6 shadow-card">
          <div className="mb-6">
            <div className="mb-2 flex items-center gap-2 font-mono text-[12px] text-ink-muted">
              <span>Renaissance Africa Energy</span>
            </div>
            <h1 className="text-[28px] leading-[1.15] font-medium tracking-[-0.02em] text-ink-primary">
              Partner access
            </h1>
            <p className="mt-2 text-[14px] leading-5 text-ink-secondary">
              Sign in with your consortium partner credentials to open asset
              transition telemetry and OML handover records.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="partner-select"
                className="mb-1.5 block text-[13px] text-ink-secondary"
              >
                Consortium partner
              </label>
              <select
                id="partner-select"
                value={partner}
                onChange={(e) =>
                  handlePartnerChange(e.target.value as ConsortiumPartner)
                }
                className="h-10 w-full rounded-[8px] border border-hairline-strong bg-raised px-3 text-[14px] text-ink-primary outline-none transition-colors duration-150 focus:border-accent"
              >
                {CONSORTIUM_PARTNERS.map((item) => (
                  <option key={item} value={item} className="bg-panel text-ink-primary">
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="partner-email"
                className="mb-1.5 block text-[13px] text-ink-secondary"
              >
                Work email
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
                  size={16}
                  strokeWidth={1.5}
                />
                <input
                  id="partner-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(null);
                  }}
                  placeholder="name@partner.com"
                  autoComplete="email"
                  className="h-10 w-full rounded-[8px] border border-hairline-strong bg-raised pr-3 pl-9 text-[14px] text-ink-primary placeholder:text-ink-muted outline-none transition-colors duration-150 focus:border-accent"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="access-code"
                  className="block text-[13px] text-ink-secondary"
                >
                  Partner access code
                </label>
                <span className="font-mono text-[12px] text-ink-muted">
                  Demo: {DEMO_ACCESS_CODE}
                </span>
              </div>
              <div className="relative">
                <KeyRound
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-muted"
                  size={16}
                  strokeWidth={1.5}
                />
                <input
                  id="access-code"
                  type="password"
                  value={accessCode}
                  onChange={(e) => {
                    setAccessCode(e.target.value);
                    setError(null);
                  }}
                  placeholder="Enter access code"
                  autoComplete="current-password"
                  className="h-10 w-full rounded-[8px] border border-hairline-strong bg-raised pr-3 pl-9 font-mono text-[14px] text-ink-primary placeholder:font-sans placeholder:text-ink-muted outline-none transition-colors duration-150 focus:border-accent"
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-[8px] border border-negative/30 bg-negative/10 px-3 py-2 text-[13px] text-negative"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-[8px] bg-ink-primary px-4 text-[14px] font-medium text-canvas transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
            >
              <span>{isSubmitting ? "Opening console" : "Sign in"}</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </form>

          <div className="mt-5 flex items-center gap-2 border-t border-hairline pt-4 text-[12px] text-ink-muted">
            <ShieldCheck size={16} strokeWidth={1.5} className="shrink-0 text-ink-muted" />
            <span>
              Consortium read-only telemetry session for SPDC onshore and swamp
              asset handover
            </span>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex w-full max-w-[1120px] items-center justify-between px-6 pb-6 text-[12px] text-ink-muted">
        <span>Renaissance Africa Energy Consortium</span>
        <span className="font-mono tabular-nums">4.40°N–5.90°N · 5.15°E–7.30°E</span>
      </footer>
    </main>
  );
}
