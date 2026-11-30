"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, KeyRound, Mail, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StrataLogo } from "@/components/StrataLogo";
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
        "strata_session",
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
      <header className="industrial-topbar sticky top-0 z-30">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <StrataLogo variant="default" size="sm" href="/" />
            <span className="hidden text-hairline-strong sm:inline">/</span>
            <span className="hidden font-mono text-[11px] text-ink-secondary sm:inline">
              Renaissance Africa Energy
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 font-mono text-[11px] text-ink-secondary tabular-nums sm:flex">
              <span className="h-1.5 w-1.5 bg-positive" />
              <span>NIGER DELTA GRID // 12 MONITORED LEASES</span>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <section className="mx-auto my-auto w-full max-w-[440px] px-4 py-12 sm:px-6">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted transition-colors duration-150 hover:text-ink-primary"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            <span>RETURN TO OVERVIEW</span>
          </Link>
        </div>

        <div className="chamfer-panel border border-hairline-strong bg-card p-6 sm:p-8">
          <div className="mb-6 border-b border-hairline pb-5">
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-accent">
              <span>RENAISSANCE AFRICA ENERGY</span>
              <span className="tabular-nums">GATEKEEPER // 01</span>
            </div>
            <h1 className="font-display text-[28px] leading-[1.08] font-medium tracking-[-0.02em] text-ink-primary uppercase">
              PARTNER ACCESS
            </h1>
            <p className="mt-2 font-mono text-[12px] leading-5 text-ink-secondary">
              Authenticate with consortium partner credentials to open OML
              telemetry and handover records.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="partner-select"
                className="mb-1.5 block font-mono text-[11px] text-ink-secondary"
              >
                Consortium partner
              </label>
              <select
                id="partner-select"
                value={partner}
                onChange={(e) =>
                  handlePartnerChange(e.target.value as ConsortiumPartner)
                }
                className="h-10 w-full border border-hairline-strong bg-raised px-3 font-mono text-[13px] text-ink-primary outline-none transition-colors duration-150 focus:border-accent"
              >
                {CONSORTIUM_PARTNERS.map((item) => (
                  <option
                    key={item}
                    value={item}
                    className="bg-panel text-ink-primary"
                  >
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="partner-email"
                className="mb-1.5 block font-mono text-[11px] text-ink-secondary"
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
                  className="h-10 w-full border border-hairline-strong bg-raised pr-3 pl-9 font-mono text-[13px] text-ink-primary placeholder:text-ink-muted outline-none transition-colors duration-150 focus:border-accent"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="access-code"
                  className="block font-mono text-[11px] text-ink-secondary"
                >
                  Partner access code
                </label>
                <span className="font-mono text-[11px] text-ink-muted">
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
                  className="h-10 w-full border border-hairline-strong bg-raised pr-3 pl-9 font-mono text-[13px] text-ink-primary placeholder:font-sans placeholder:text-ink-muted outline-none transition-colors duration-150 focus:border-accent"
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="border border-negative/40 bg-negative/10 px-3 py-2 font-mono text-[12px] text-negative"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="chamfer-btn mt-2 flex h-11 w-full items-center justify-center gap-2 bg-vermilion px-4 font-mono text-[12px] font-medium tracking-[0.04em] text-carbon uppercase transition-opacity duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
            >
              <span>
                {isSubmitting ? "OPENING COMMAND CENTER" : "ENTER COMMAND CENTER"}
              </span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </form>

          <div className="mt-5 flex items-center gap-2 border-t border-hairline pt-4 font-mono text-[11px] text-ink-muted">
            <ShieldCheck
              size={16}
              strokeWidth={1.5}
              className="shrink-0 text-ink-muted"
            />
            <span>
              Read-only consortium telemetry session for SPDC onshore and swamp
              asset handover
            </span>
          </div>
        </div>
      </section>

      <footer className="border-t border-hairline bg-panel">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-4 font-mono text-[11px] text-ink-muted sm:px-6">
          <span>STRATA // RENAISSANCE AFRICA ENERGY</span>
          <span className="tabular-nums">4.40°N–5.90°N · 5.15°E–7.30°E</span>
        </div>
      </footer>
    </main>
  );
}
