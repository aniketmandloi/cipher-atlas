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

const column = "mx-auto w-full max-w-[66rem] border-dashed border-border sm:border-x";
const section = "scroll-mt-28 border-b border-border lg:scroll-mt-14";
const sectionHead = "px-6 pt-24 pb-12 sm:px-10 sm:pt-28 sm:pb-14";
const sectionHeading =
  "text-balance text-3xl font-medium leading-tight tracking-[-0.0225em] sm:text-5xl sm:leading-[3.5rem]";
const cellGrid = "grid gap-px border-t border-border bg-border";
const cardTitle = "text-lg font-medium tracking-[-0.0025em]";
const riskColors: Record<Risk, string> = {
  critical: "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300",
  high: "bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
  medium: "bg-yellow-50 text-yellow-800 dark:bg-yellow-500/10 dark:text-yellow-200",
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
        "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium leading-none",
        riskColors[risk],
      )}
    >
      {riskLabel[risk]}
    </span>
  );
}

function BrandMark() {
  return (
    <span
      aria-hidden="true"
      className="grid size-7 shrink-0 place-items-center rounded-md bg-primary text-[10px] font-semibold text-primary-foreground"
    >
      {brand.mark}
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
    "py-2 text-sm text-muted-foreground transition-colors hover:text-foreground";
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
    <figure className="relative overflow-hidden rounded-xl border border-border bg-card text-left">
      <figcaption className="flex items-center gap-2 border-b border-border px-4 py-3 text-sm font-medium">
        <FileText aria-hidden="true" className="size-4 text-muted-foreground" />
        Sample report
      </figcaption>
      <div className="grid md:grid-cols-[13rem_minmax(0,1fr)]">
        <div aria-hidden="true" className="hidden border-r border-border p-3 md:block">
          <div className="flex items-center gap-2 px-2 py-1.5 text-sm font-medium">
            <BrandMark />
            {brand.name}
          </div>
          <ul className="mt-4 space-y-0.5">
            {categories.map(({ id, name }, index) => (
              <li
                key={id}
                className={cn(
                  "truncate rounded-md px-2 py-1.5 text-sm",
                  index === 0 ? "bg-muted text-foreground" : "text-muted-foreground",
                )}
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
        <div className="p-4 sm:p-6">
          <dl className="grid grid-cols-3 divide-x divide-border rounded-lg border border-border">
            {previewStats.map(({ label, value }) => (
              <div
                key={label}
                className="flex min-w-0 flex-col-reverse gap-1 p-3 sm:p-4"
              >
                <dt className="text-xs leading-tight text-muted-foreground">
                  {label}
                </dt>
                <dd className="text-xl font-medium tracking-[-0.0225em] tabular-nums sm:text-3xl">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <ul aria-label="Sample findings" className="mt-4 divide-y divide-border sm:mt-5">
            {findings.slice(0, 3).map(({ id, asset, detail, risk }) => (
              <li
                key={id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-2.5 last:pb-0 sm:grid-cols-[4.5rem_minmax(0,1fr)_auto]"
              >
                <span className="hidden font-mono text-xs text-muted-foreground sm:block">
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
      </div>
    </figure>
  );
}

export default function Home() {
  const { data: session } = authClient.useSession();

  return (
    <div className="min-h-svh bg-background font-sans text-foreground selection:bg-primary/15">
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
        <div
          className={cn(
            column,
            "grid h-14 grid-cols-[1fr_auto] items-center gap-x-2 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr]",
          )}
        >
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium tracking-tight sm:text-base"
          >
            <BrandMark />
            {brand.name}
          </Link>
          <MarketingNav
            signedIn={Boolean(session)}
            className="hidden items-center gap-8 lg:flex"
          />
          <div className="flex items-center justify-end gap-1.5 sm:gap-2">
            <ThemeToggle
              variant="circle"
              className="size-8 shrink-0 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              iconClassName="size-4"
            />
            {session ? (
              <UserMenu />
            ) : (
              <>
                <Link
                  href={nav.signIn.href}
                  className={buttonCn("ghost", "sm", "shrink-0 text-sm")}
                >
                  {nav.signIn.label}
                </Link>
                <a
                  href={nav.cta.href}
                  className={buttonCn("primary", "sm", "shrink-0 text-sm")}
                >
                  {nav.cta.label}
                </a>
              </>
            )}
          </div>
        </div>
        <div className="border-t border-border lg:hidden">
          <MarketingNav
            signedIn={Boolean(session)}
            className={cn(column, "flex flex-wrap items-center gap-x-5 px-4 sm:px-6")}
          />
        </div>
      </header>

      <main>
        <section className="border-b border-border">
          <div className={cn(column, "px-6 pt-20 text-center sm:px-10 sm:pt-28")}>
            <p className="inline-flex max-w-full rounded-md bg-highlight px-2 py-1 text-xs font-medium text-highlight-foreground">
              {hero.eyebrow}
            </p>
            <h1 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-medium leading-[1.15] tracking-[-0.0225em] sm:text-5xl sm:leading-[3.5rem] lg:text-[3.5rem] lg:leading-[4rem]">
              {hero.headline}
            </h1>
            <p className="mx-auto mt-5 max-w-[40rem] text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {hero.sub}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={hero.primaryCta.href} className={buttonCn("primary", "md")}>
                {hero.primaryCta.label}
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a href={hero.secondaryCta.href} className={buttonCn("secondary", "md")}>
                {hero.secondaryCta.label}
              </a>
            </div>
            <div className="relative mt-16 pb-20 sm:mt-20 sm:pb-28">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[12%] bottom-8 h-32 rounded-[100%] bg-sky-300/25 blur-3xl dark:bg-sky-200/15"
              />
              <ReportPreview />
            </div>
          </div>
        </section>

        <div className="border-b border-border">
          <div className={column}>
            <div className="grid gap-px bg-border lg:grid-cols-[1.6fr_3fr]">
              <p className="flex items-center bg-background px-6 py-6 text-sm leading-relaxed text-muted-foreground sm:px-10">
                {trust.line}
              </p>
              <ul className="grid grid-cols-3 gap-px bg-border">
                {trust.verticals.map((vertical) => (
                  <li
                    key={vertical}
                    className="flex h-20 items-center justify-center bg-background text-sm font-medium text-muted-foreground"
                  >
                    {vertical}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <section id="product" className={section}>
          <div className={column}>
            <div className={sectionHead}>
              <p className="text-sm text-muted-foreground">{problem.kicker}</p>
              <h2 className={cn(sectionHeading, "mt-3 max-w-3xl")}>{problem.title}</h2>
              <p className="mt-5 max-w-[40rem] text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                {problem.body}
              </p>
            </div>
            <div className="border-t border-border bg-card">
              <div className="flex items-center gap-2 border-b border-border px-6 py-3 text-sm font-medium sm:px-10">
                <FileText aria-hidden="true" className="size-4 text-muted-foreground" />
                Sample report
              </div>
              <ul aria-label="Risk findings" className="divide-y divide-border">
                {findings.map(({ id, asset, detail, risk }) => (
                  <li
                    key={id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 px-6 py-3.5 sm:grid-cols-[5rem_minmax(0,1fr)_auto] sm:px-10"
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
          </div>
        </section>

        <section id="how" className={section}>
          <div className={column}>
            <div className={sectionHead}>
              <h2 className={sectionHeading}>One scan. Full inventory.</h2>
            </div>
            <ol className={cn(cellGrid, "sm:grid-cols-3")}>
              {steps.map(({ n, title, body }) => (
                <li key={n} className="bg-background p-6 sm:p-8 lg:p-10">
                  <span className="font-mono text-xs text-muted-foreground">{n}</span>
                  <h3 className={cn(cardTitle, "mt-8")}>{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="coverage" className={section}>
          <div className={column}>
            <div className={sectionHead}>
              <h2 className={sectionHeading}>Everything quantum can break.</h2>
            </div>
            <ul className={cn(cellGrid, "sm:grid-cols-2 lg:grid-cols-6")}>
              {categories.map(({ id, name, blurb, sample, risk }) => (
                <li
                  key={id}
                  className="flex flex-col bg-background p-6 sm:p-8 sm:last:col-span-2 lg:col-span-2 lg:p-10 lg:[&:nth-child(-n+2)]:col-span-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <h3 className={cardTitle}>{name}</h3>
                    <RiskLabel risk={risk} />
                  </div>
                  <p className="mt-2 grow text-sm leading-relaxed text-muted-foreground">
                    {blurb}
                  </p>
                  <p className="mt-6 font-mono text-xs text-muted-foreground">{sample}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="pricing" className={section}>
          <div className={column}>
            <div className="grid gap-px bg-border lg:grid-cols-2">
              <div className="flex flex-col justify-center bg-background px-6 py-20 sm:px-10 sm:py-28">
                <div className="text-7xl font-medium leading-none tracking-[-0.04em] tabular-nums sm:text-8xl">
                  {proof.stat}
                </div>
                <p className="mt-4 text-lg font-medium tracking-[-0.0025em]">{proof.statLabel}</p>
                <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                  {proof.body}
                </p>
              </div>
              <div className="bg-card px-6 py-20 sm:px-10 sm:py-28">
                <h2 className="text-sm text-muted-foreground">{pricing.tier}</h2>
                <div className="mt-3 flex flex-wrap items-baseline gap-1.5">
                  <span className="text-5xl font-medium tracking-[-0.0225em] tabular-nums">
                    {pricing.price}
                  </span>
                  <span className="text-muted-foreground">{pricing.period}</span>
                </div>
                <ul className="mt-8 space-y-3 border-t border-border pt-8">
                  {pricing.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-foreground" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={pricing.cta.href}
                  className={buttonCn("primary", "md", "mt-8 w-full")}
                >
                  {pricing.cta.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </a>
                <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
                  {pricing.secondary}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="pilot" className={section}>
          <div className={cn(column, "px-6 py-24 text-center sm:px-10 sm:py-32")}>
            <h2 className={cn(sectionHeading, "mx-auto max-w-2xl")}>{finalCta.title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground sm:text-lg">
              {finalCta.body}
            </p>
            <a href={finalCta.cta.href} className={buttonCn("primary", "md", "mt-8")}>
              {finalCta.cta.label}
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div
          className={cn(
            column,
            "flex flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-8 text-sm text-muted-foreground sm:px-10",
          )}
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-medium tracking-tight text-foreground">{brand.name}</span>
            <span className="text-xs">{footer.tagline}</span>
          </div>
          <span className="text-xs">© {new Date().getFullYear()} {brand.name}</span>
        </div>
      </footer>
    </div>
  );
}
