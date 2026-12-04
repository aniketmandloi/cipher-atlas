"use client";

import { ArrowRight, Check, FileText } from "lucide-react";
import Link from "next/link";

import { ThemeToggle, buttonCn } from "@cipher-atlas/ui/components/motion";
import { cn } from "@cipher-atlas/ui/lib/utils";

import UserMenu from "@/components/user-menu";
import { authClient } from "@/lib/auth-client";
import {
  brand,
  categories,
  dashboardStats,
  finalCta,
  findings,
  footer,
  hero,
  nav,
  pricing,
  problem,
  proof,
  type Risk,
  riskLabel,
  steps,
  trust,
} from "@/components/marketing/content";

import styles from "./marketing.module.css";

const container = "mx-auto w-full max-w-[76rem] px-4 sm:px-8 lg:px-10";
const section = "scroll-mt-32 py-16 sm:py-22 lg:scroll-mt-20 lg:py-26";
const sectionHeading =
  "text-balance font-display text-3xl font-normal leading-tight tracking-[-0.04em] sm:text-[2.5rem]";
const riskColors: Record<Risk, string> = {
  critical: "bg-rose-50 text-rose-800 dark:bg-rose-950 dark:text-rose-200",
  high: "bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
  medium: "bg-indigo-50 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200",
  low: "bg-secondary text-muted-foreground",
};

const previewStats = [
  { label: "Assets scanned", value: dashboardStats.scanned },
  { label: "Findings", value: dashboardStats.findings },
  { label: "Critical", value: dashboardStats.critical },
];

function RiskLabel({ risk }: { risk: Risk }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium leading-none",
        riskColors[risk],
      )}
    >
      {riskLabel[risk]}
    </span>
  );
}

function MarketingNav({
  className,
  signedIn,
}: {
  className: string;
  signedIn: boolean;
}) {
  const navLink =
    "py-2 text-sm font-medium text-muted-foreground hover:text-primary";
  return (
    <nav aria-label="Main navigation" className={className}>
      {nav.links.map(({ href, label }) => (
        <a key={href} href={href} className={navLink}>
          {label}
        </a>
      ))}
      {signedIn && (
        <Link href="/dashboard" className={navLink}>
          Dashboard
        </Link>
      )}
    </nav>
  );
}

function ReportPreview() {
  return (
    <figure className={styles.preview}>
      <figcaption className="flex items-center gap-2.5 border-b border-border bg-secondary/60 px-4 py-3.5 text-sm font-semibold sm:px-6">
        <FileText aria-hidden="true" className="size-4 text-primary" />
        Sample report
      </figcaption>
      <div className="p-4 sm:p-6">
        <dl className="grid grid-cols-3 divide-x divide-border rounded-xl border border-border">
          {previewStats.map(({ label, value }) => (
            <div
              key={label}
              className="flex min-w-0 flex-col-reverse gap-1 p-2.5 sm:p-4"
            >
              <dt className="text-xs leading-tight text-muted-foreground">
                {label}
              </dt>
              <dd className="text-xl font-medium tracking-tight tabular-nums sm:text-3xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <ul aria-label="Sample findings" className="mt-4 divide-y divide-border sm:mt-5">
          {findings.slice(0, 3).map(({ id, asset, detail, risk }) => (
            <li
              key={id}
              className="flex items-center justify-between gap-3 py-2.5 last:pb-0 sm:py-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium">{asset}</p>
                <p className="mt-0.5 text-xs text-muted-foreground wrap-anywhere">
                  {detail}
                </p>
              </div>
              <RiskLabel risk={risk} />
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

export default function Home() {
  const { data: session } = authClient.useSession();

  return (
    <div className="min-h-svh bg-background font-sans text-foreground selection:bg-primary/15">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div
          className={cn(
            container,
            "grid min-h-15 grid-cols-[1fr_auto] items-center gap-x-2 lg:grid-cols-[1fr_auto_1fr]",
          )}
        >
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold tracking-tight sm:gap-2 sm:text-base"
          >
            <span
              aria-hidden="true"
              className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary text-[10px] font-bold text-primary-foreground sm:size-8"
            >
              {brand.mark}
            </span>
            {brand.name}
          </Link>
          <MarketingNav
            signedIn={Boolean(session)}
            className="hidden items-center gap-6 lg:flex xl:gap-9"
          />
          <div className="flex items-center justify-end gap-1.5 sm:gap-3">
            <ThemeToggle
              variant="circle"
              className="size-8 shrink-0 rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
              iconClassName="size-4"
            />
            {session ? (
              <UserMenu />
            ) : (
              <>
                <Link
                  href={nav.signIn.href}
                  className="shrink-0 py-2 text-xs font-medium hover:text-primary sm:text-sm"
                >
                  {nav.signIn.label}
                </Link>
                <a
                  href={nav.cta.href}
                  className={buttonCn("primary", "sm", "shrink-0 px-2.5 sm:h-9 sm:px-4")}
                >
                  {nav.cta.label}
                </a>
              </>
            )}
          </div>
        </div>
        <MarketingNav
          signedIn={Boolean(session)}
          className={cn(
            container,
            "flex flex-wrap items-center gap-x-4 border-t border-border sm:gap-x-6 lg:hidden",
          )}
        />
      </header>

      <main>
        <section className={styles.hero}>
          <div
            className={cn(
              container,
              "grid items-center gap-10 py-14 sm:gap-14 sm:py-20 lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:py-24 xl:gap-14",
            )}
          >
            <div>
              <p className="max-w-md text-xs font-semibold leading-relaxed text-primary sm:text-sm">
                {hero.eyebrow}
              </p>
              <h1 className="mt-5 max-w-[14ch] text-balance font-display text-[clamp(2.35rem,7vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.055em] lg:text-[clamp(3.3rem,5vw,4.3rem)]">
                {hero.headline}
              </h1>
              <p className="mt-5 max-w-[49ch] text-pretty text-base leading-7 text-muted-foreground sm:mt-6 sm:text-lg sm:leading-8">
                {hero.sub}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-8">
                <a
                  href={hero.primaryCta.href}
                  className={buttonCn("primary", "md", "h-11")}
                >
                  {hero.primaryCta.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </a>
                <a
                  href={hero.secondaryCta.href}
                  className={buttonCn("ghost", "md", "h-11 px-3 text-primary hover:text-primary")}
                >
                  {hero.secondaryCta.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
            <ReportPreview />
          </div>
        </section>

        <div className="border-y border-border bg-secondary/50">
          <div
            className={cn(
              container,
              "flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 sm:py-6",
            )}
          >
            <p className="text-sm leading-relaxed text-muted-foreground">
              {trust.line}
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium sm:gap-x-8">
              {trust.verticals.map((vertical) => (
                <li key={vertical}>{vertical}</li>
              ))}
            </ul>
          </div>
        </div>

        <section
          id="product"
          className={cn(
            container,
            section,
            "grid items-start gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16",
          )}
        >
          <div>
            <p className="text-sm font-semibold text-primary">{problem.kicker}</p>
            <h2 className={cn(sectionHeading, "mt-3")}>{problem.title}</h2>
            <p className="mt-4 max-w-[48ch] leading-7 text-muted-foreground">
              {problem.body}
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <div className="flex items-center gap-2.5 border-b border-border bg-secondary/65 px-4 py-3.5 text-sm font-semibold sm:px-6">
              <FileText aria-hidden="true" className="size-4 text-primary" />
              Sample report
            </div>
            <ul aria-label="Risk findings" className="divide-y divide-border">
              {findings.map(({ id, asset, detail, risk }) => (
                <li
                  key={id}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3.5 sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:px-6"
                >
                  <span className="col-span-2 font-mono text-xs text-muted-foreground sm:col-span-1">
                    {id}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{asset}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground wrap-anywhere">
                      {detail}
                    </p>
                  </div>
                  <RiskLabel risk={risk} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="border-y border-border bg-secondary/60">
          <section id="how" className={cn(container, section)}>
            <h2 className={sectionHeading}>One scan. Full inventory.</h2>
            <ol className="mt-8 grid divide-y divide-border rounded-2xl border border-border bg-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {steps.map(({ n, title, body }) => (
                <li key={n} className="p-5 sm:p-6 lg:p-8">
                  <span className="font-mono text-xs font-medium text-primary">
                    {n}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section id="coverage" className={cn(container, section)}>
          <h2 className={sectionHeading}>Everything quantum can break.</h2>
          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-6">
            {categories.map(({ id, name, blurb, sample, risk }) => (
              <li
                key={id}
                className="flex flex-col bg-card p-5 sm:p-6 sm:last:col-span-2 lg:col-span-2 lg:p-7 lg:[&:nth-child(-n+2)]:col-span-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <h3 className="text-lg font-semibold tracking-tight">{name}</h3>
                  <RiskLabel risk={risk} />
                </div>
                <p className="mt-2 grow text-sm leading-relaxed text-muted-foreground">
                  {blurb}
                </p>
                <p className="mt-5 font-mono text-xs text-muted-foreground">{sample}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="border-y border-border bg-secondary/60">
          <section
            id="pricing"
            className={cn(container, section, "grid items-center gap-9 lg:grid-cols-2 lg:gap-20")}
          >
            <div>
              <div className="font-display text-7xl font-normal leading-none tracking-[-0.07em] text-primary tabular-nums sm:text-8xl">
                {proof.stat}
              </div>
              <p className="mt-2 text-lg font-medium tracking-tight">{proof.statLabel}</p>
              <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
                {proof.body}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-[0_16px_36px_-26px_#1a286a80] sm:p-8 dark:shadow-none">
              <h2 className="text-sm font-semibold text-primary">{pricing.tier}</h2>
              <div className="mt-3 flex flex-wrap items-baseline gap-1.5">
                <span className="font-display text-5xl font-medium tracking-[-0.06em] tabular-nums">
                  {pricing.price}
                </span>
                <span className="text-muted-foreground">{pricing.period}</span>
              </div>
              <ul className="mt-6 space-y-3 border-t border-border pt-6">
                {pricing.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={pricing.cta.href}
                className={buttonCn("primary", "md", "mt-7 h-11 w-full")}
              >
                {pricing.cta.label}
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
                {pricing.secondary}
              </p>
            </div>
          </section>
        </div>

        <section
          id="pilot"
          className={cn(container, section, "grid items-center gap-6 md:grid-cols-[1fr_auto] md:gap-10")}
        >
          <div>
            <h2 className={sectionHeading}>{finalCta.title}</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
              {finalCta.body}
            </p>
          </div>
          <a href={finalCta.cta.href} className={buttonCn("primary", "md", "h-11 w-fit")}>
            {finalCta.cta.label}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </section>
      </main>

      <footer className="border-t border-border bg-secondary/60">
        <div
          className={cn(
            container,
            "flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-7 text-sm text-muted-foreground",
          )}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-semibold tracking-tight text-foreground">{brand.name}</span>
            <span className="text-xs">{footer.tagline}</span>
          </div>
          <span className="text-xs">© {new Date().getFullYear()} {brand.name}</span>
        </div>
      </footer>
    </div>
  );
}
