import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout_id: string }>;
}) {
  const { checkout_id } = await searchParams;

  return (
    <main className="grid min-h-svh place-items-center bg-linear-to-br from-primary/10 via-muted to-background px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-7 text-center text-card-foreground shadow-lg shadow-primary/5 sm:p-10">
        <span className="mx-auto grid size-12 place-items-center rounded-xl bg-accent text-accent-foreground">
          <Check aria-hidden="true" className="size-6" />
        </span>
        <p className="mt-6 text-sm font-medium text-muted-foreground">Payment confirmed</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.045em]">
          Payment Successful
        </h1>
        {checkout_id && (
          <p className="mt-4 font-mono text-xs wrap-anywhere text-muted-foreground">
            ID: {checkout_id}
          </p>
        )}
        <Link
          href="/dashboard"
          className="mt-7 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Go to Dashboard
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </main>
  );
}
