export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Marketing stays light whatever the app theme is.
  return (
    <div className="light min-h-svh bg-background text-foreground">{children}</div>
  );
}
