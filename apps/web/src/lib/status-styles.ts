export type StatusTone = "positive" | "warning" | "info" | "negative" | "neutral";

export interface ToneBadgeProps {
  variant: "outline" | "destructive" | "secondary";
  className?: string;
}

export function toneBadgeProps(tone: StatusTone): ToneBadgeProps {
  switch (tone) {
    case "positive":
      return {
        variant: "outline",
        className:
          "border-emerald-600/20 bg-emerald-50 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-300",
      };
    case "warning":
      return {
        variant: "outline",
        className:
          "border-amber-600/20 bg-amber-50 text-amber-800 dark:border-amber-400/20 dark:bg-amber-500/10 dark:text-amber-200",
      };
    case "info":
      return {
        variant: "outline",
        className:
          "border-sky-600/20 bg-sky-50 text-sky-700 dark:border-sky-400/20 dark:bg-sky-500/10 dark:text-sky-300",
      };
    case "negative":
      return { variant: "destructive" };
    case "neutral":
      return { variant: "secondary" };
  }
}

export const riskLevelChartColors = {
  critical: "var(--destructive)",
  high: "var(--chart-1)",
  medium: "var(--chart-4)",
  low: "var(--chart-2)",
} as const;

export const categoryChartColors = {
  certificate: "var(--chart-1)",
  tls: "var(--chart-2)",
  dependency: "var(--chart-3)",
  hndl: "var(--chart-4)",
} as const;
