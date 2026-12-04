"use client";

import type Link from "next/link";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@cipher-atlas/ui/lib/utils";
import { Cable, ChevronLeft, LayoutDashboard, ListTodo, ScanSearch } from "lucide-react";
import { motion } from "motion/react";

type Href = Parameters<typeof Link>[0]["href"];

const brand = { name: "Cipher Atlas", mark: "CA" } as const;

const links = [
  { to: "/dashboard" as Href, label: "Dashboard", Icon: LayoutDashboard },
  { to: "/dashboard/connectors" as Href, label: "Connectors", Icon: Cable },
  { to: "/dashboard/scans" as Href, label: "Scans", Icon: ScanSearch },
  { to: "/todos" as Href, label: "Todos", Icon: ListTodo },
];

const SPRING = { type: "spring" as const, stiffness: 380, damping: 32 };

interface AppSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 208 }}
      transition={SPRING}
      initial={false}
      className="fixed inset-y-0 left-0 z-30 hidden flex-col overflow-hidden border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex"
    >
      <div className="flex h-14 shrink-0 items-center border-b border-sidebar-border px-3">
        <NextLink
          href="/"
          aria-label={brand.name}
          className={cn(
            "flex h-10 items-center gap-2.5 rounded-md px-1.5 text-sm font-medium tracking-tight",
            collapsed && "w-full justify-center px-0",
          )}
        >
          <span
            aria-hidden
            className="grid size-7 shrink-0 place-items-center rounded-md bg-sidebar-primary text-[10px] font-semibold text-sidebar-primary-foreground"
          >
            {brand.mark}
          </span>
          {!collapsed && <span className="whitespace-nowrap">{brand.name}</span>}
        </NextLink>
      </div>

      <nav aria-label="App navigation" className="mt-3 flex min-h-0 flex-col gap-0.5 overflow-y-auto px-3 py-1">
        {links.map(({ to, label, Icon }) => {
          const active =
            pathname === String(to) ||
            (String(to) !== "/dashboard" && pathname.startsWith(String(to)));
          return (
            <NextLink
              key={String(to)}
              href={to}
              title={collapsed ? label : undefined}
              aria-label={collapsed ? label : undefined}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-8 shrink-0 items-center gap-2.5 rounded-md px-2.5 text-sm transition-colors",
                collapsed && "justify-center px-0",
                active
                  ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
              )}
            >
              <Icon aria-hidden className="size-4 shrink-0" />
              {!collapsed && <span className="whitespace-nowrap">{label}</span>}
            </NextLink>
          );
        })}
      </nav>

      <div className="mt-auto shrink-0 border-t border-sidebar-border p-3">
        <button
          type="button"
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "flex h-8 w-full items-center gap-2.5 rounded-md px-2.5 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
            collapsed && "justify-center px-0",
          )}
        >
          <ChevronLeft aria-hidden className={cn("size-4 shrink-0", collapsed && "rotate-180")} />
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </motion.aside>
  );
}
