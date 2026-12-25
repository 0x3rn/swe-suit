"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Code2,
  Compass,
  HelpCircle,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Terminal,
  User,
  X,
} from "lucide-react";
import type { PublicUser } from "@/lib/auth/service";
import { SuiteMark } from "@/components/brand/suite-mark";
import { GlobalSearch } from "@/components/layout/global-search";
import { SITE } from "@/config/site";
import { hydrateProgressFromD1, setRemoteSyncEnabled } from "@/lib/progress";

const SIDEBAR_KEY = "se_suite_sidebar_collapsed";
const SIDEBAR_EVENT = "se-suite-sidebar-pref";

function subscribeSidebar(onChange: () => void) {
  window.addEventListener(SIDEBAR_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(SIDEBAR_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readSidebarCollapsed() {
  try {
    return window.localStorage.getItem(SIDEBAR_KEY) === "1";
  } catch {
    return false;
  }
}

const LEARN_NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, match: (p: string) => p === "/dashboard" },
  {
    href: "/curriculum",
    label: "Curriculum",
    icon: Compass,
    match: (p: string) => p === "/curriculum" || p.startsWith("/curriculum/"),
  },
  {
    href: "/labs",
    label: "Code Labs",
    icon: Code2,
    match: (p: string) => p === "/labs" || p.startsWith("/labs/"),
  },
];

const PRACTICE_NAV = [
  {
    href: "/playground",
    label: "Playground",
    icon: Terminal,
    match: (p: string) => p === "/playground" || p.startsWith("/playground/"),
  },
  {
    href: "/practice",
    label: "Interview Practice",
    icon: HelpCircle,
    match: (p: string) => p === "/practice" || p.startsWith("/practice/"),
  },
];

function getUserInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const MOBILE_TABS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, match: (p: string) => p === "/dashboard" },
  { href: "/curriculum", label: "Curriculum", icon: Compass, match: (p: string) => p.startsWith("/curriculum") },
  { href: "/playground", label: "Playground", icon: Terminal, match: (p: string) => p.startsWith("/playground") },
  { href: "/practice", label: "Practice", icon: HelpCircle, match: (p: string) => p.startsWith("/practice") },
];

export function WorkspaceShell({
  children,
  fullWidth = false,
  defaultCollapsed = false,
  initialUser,
}: {
  children: ReactNode;
  fullWidth?: boolean;
  defaultCollapsed?: boolean;
  initialUser?: PublicUser | null;
}) {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [user, setUser] = useState<{ id: string; name: string; email: string } | null>(initialUser ?? null);
  const [signingOut, setSigningOut] = useState(false);
  const persistedCollapsed = useSyncExternalStore(subscribeSidebar, readSidebarCollapsed, () => false);
  const [readerCollapsed, setReaderCollapsed] = useState(true);
  const collapsed = defaultCollapsed ? readerCollapsed : persistedCollapsed;

  useEffect(() => {
    if (initialUser) {
      setUser(initialUser);
      setRemoteSyncEnabled(true);
      void hydrateProgressFromD1(false);
      return;
    }
    let active = true;
    fetch("/api/auth/me")
      .then((res) => (res.ok ? (res.json() as Promise<{ user: { id: string; name: string; email: string } | null }>) : { user: null }))
      .then((data) => {
        if (!active) return;
        setUser(data.user);
        setRemoteSyncEnabled(Boolean(data.user));
        if (data.user) {
          void hydrateProgressFromD1(false);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [initialUser]);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await fetch("/api/auth/sign-out", { method: "POST" });
    } finally {
      setRemoteSyncEnabled(false);
      setUser(null);
      setSigningOut(false);
      window.location.href = "/sign-in";
    }
  }

  const toggleCollapsed = () => {
    if (defaultCollapsed) {
      setReaderCollapsed((v) => !v);
      return;
    }
    try {
      window.localStorage.setItem(SIDEBAR_KEY, collapsed ? "0" : "1");
    } catch {}
    window.dispatchEvent(new Event(SIDEBAR_EVENT));
  };

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const renderLinks = (
    heading: string,
    items: typeof LEARN_NAV,
    compact: boolean,
    onNav?: () => void
  ) => (
    <div className="space-y-1">
      {!compact && (
        <p className="px-2.5 text-[11px] font-medium uppercase tracking-wider text-[var(--neutral-400)] mb-1">
          {heading}
        </p>
      )}
      <ul className="space-y-0.5 list-none p-0 m-0">
        {items.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;
          const classes = `min-h-[36px] px-2.5 py-1.5 rounded-[var(--radius-sm)] flex items-center gap-2.5 text-[13.5px] transition-colors duration-150 ${
            compact ? "justify-center" : ""
          } ${
            active
              ? "bg-[var(--neutral-100)] text-[var(--neutral-900)] font-semibold"
              : "text-[var(--neutral-600)] font-medium hover:bg-[var(--neutral-50)] hover:text-[var(--neutral-900)]"
          }`;
          const inner = (
            <>
              <Icon
                className={`w-[16px] h-[16px] shrink-0 ${
                  active ? "text-[var(--accent-600)]" : "text-[var(--neutral-400)]"
                }`}
              />
              {!compact && <span className="truncate">{item.label}</span>}
            </>
          );
          return (
            <li key={item.href}>
              {item.href.startsWith("/playground") ? (
                <a
                  href={item.href}
                  onClick={onNav}
                  title={compact ? item.label : undefined}
                  aria-current={active ? "page" : undefined}
                  className={classes}
                >
                  {inner}
                </a>
              ) : (
                <Link
                  href={item.href}
                  onClick={onNav}
                  title={compact ? item.label : undefined}
                  aria-current={active ? "page" : undefined}
                  className={classes}
                >
                  {inner}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--neutral-50)] text-[var(--neutral-900)]">
      {/* Desktop collapsible sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 border-r border-[var(--neutral-150)] bg-white transition-[width] duration-200 sticky top-0 h-screen ${
          collapsed ? "w-[64px]" : "w-[236px]"
        }`}
      >
        <div className={`h-14 border-b border-[var(--neutral-150)] px-3.5 flex items-center ${collapsed ? "justify-center" : ""}`}>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--neutral-900)] min-w-0"
            style={{ fontFamily: "var(--font-serif)" }}
            title={SITE.name}
          >
            <SuiteMark className="w-5 h-5 text-[var(--accent-600)] shrink-0" />
            {!collapsed && <span className="truncate">{SITE.shortName}</span>}
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto p-2.5 space-y-5">
          {renderLinks("Learn", LEARN_NAV, collapsed)}
          {renderLinks("Practice", PRACTICE_NAV, collapsed)}
        </div>

        <div className="p-2.5 border-t border-[var(--neutral-150)]">
          {user ? (
            collapsed ? (
              <div className="flex flex-col items-center gap-2">
                <div
                  title={user.name}
                  className="w-8 h-8 rounded-full bg-[var(--accent-100)] text-[var(--accent-600)] text-xs font-semibold flex items-center justify-center"
                >
                  {getUserInitials(user.name)}
                </div>
                <button
                  type="button"
                  disabled={signingOut}
                  onClick={handleSignOut}
                  aria-label="Sign out"
                  title="Sign out"
                  className="p-2 rounded-[var(--radius-sm)] text-[var(--neutral-600)] hover:bg-[var(--neutral-100)] hover:text-[var(--neutral-900)] cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2 px-1 py-0.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-[var(--accent-100)] text-[var(--accent-600)] text-xs font-semibold flex items-center justify-center shrink-0">
                    {getUserInitials(user.name)}
                  </div>
                  <span className="text-sm font-medium text-[var(--neutral-900)] truncate">{user.name}</span>
                </div>
                <button
                  type="button"
                  disabled={signingOut}
                  onClick={handleSignOut}
                  aria-label="Sign out"
                  title="Sign out"
                  className="p-2 rounded-[var(--radius-sm)] text-[var(--neutral-600)] hover:bg-[var(--neutral-100)] hover:text-[var(--neutral-900)] shrink-0 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )
          ) : !collapsed ? (
            <div className="space-y-2 text-xs text-[var(--neutral-600)]">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--neutral-800)]">
                <User className="w-3.5 h-3.5 text-[var(--accent-600)]" />
                <span>Sign in</span>
              </div>
              <Link
                href="/sign-in"
                className="w-full min-h-[34px] px-2.5 rounded-[var(--radius-sm)] bg-[var(--accent-600)] hover:bg-[var(--accent-700)] text-white font-semibold inline-flex items-center justify-center gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign in or create account</span>
              </Link>
            </div>
          ) : null}
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-black/35"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="w-72 max-w-[85vw] bg-white h-full border-r border-[var(--neutral-200)] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-15 border-b border-[var(--neutral-200)] px-4 flex items-center justify-between">
              <span className="font-semibold text-base" style={{ fontFamily: "var(--font-serif)" }}>
                {SITE.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
                className="p-2 rounded-[var(--radius-sm)] text-[var(--neutral-600)] hover:bg-[var(--neutral-100)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 space-y-6 flex-1 overflow-y-auto">
              {renderLinks("Learn", LEARN_NAV, false, () => setMobileOpen(false))}
              {renderLinks("Practice", PRACTICE_NAV, false, () => setMobileOpen(false))}
            </div>
          </aside>
        </div>
      )}

      {/* Main Workspace Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-14 border-b border-[var(--neutral-150)] bg-white px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <button
              type="button"
              onClick={toggleCollapsed}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden lg:inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-[var(--radius-sm)] text-[var(--neutral-500)] hover:bg-[var(--neutral-100)] hover:text-[var(--neutral-900)] shrink-0 cursor-pointer transition-colors"
            >
              {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-[var(--radius-sm)] text-[var(--neutral-700)] hover:bg-[var(--neutral-100)]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="min-h-[34px] px-3 rounded-[var(--radius-sm)] border border-[var(--neutral-200)] bg-[var(--neutral-50)] hover:bg-[var(--neutral-100)] text-[13px] text-[var(--neutral-500)] inline-flex items-center gap-2.5 transition-colors w-full sm:w-72 justify-between min-w-0 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 truncate">
                <Search className="w-3.5 h-3.5 text-[var(--neutral-400)] shrink-0" />
                <span className="truncate">Search lessons, tracks, or labs</span>
              </span>
              <kbd className="hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded border border-[var(--neutral-200)] bg-white text-[var(--neutral-500)] shrink-0">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/playground"
              className="min-h-[34px] px-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--neutral-800)] border border-[var(--neutral-200)] bg-white hover:bg-[var(--neutral-50)] hover:border-[var(--neutral-300)] rounded-[var(--radius-sm)] transition-colors"
            >
              <Terminal className="w-3.5 h-3.5 text-[var(--accent-600)]" />
              <span className="hidden sm:inline">Playground</span>
            </a>
          </div>
        </header>

        <main
          className={`flex-1 page-enter ${
            fullWidth
              ? "w-full pb-20 lg:pb-0"
              : "mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-10 py-8 sm:py-10 pb-24 lg:pb-12"
          }`}
        >
          {children}
        </main>
      </div>

      {/* Responsive mobile bottom bar (Avenpath pattern) */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-[var(--neutral-200)] bg-white px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center justify-around"
      >
        {MOBILE_TABS.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;
          const classes = `flex flex-col items-center gap-0.5 px-3 py-1 rounded-[var(--radius-sm)] text-[11px] font-medium ${
            active ? "text-[var(--accent-600)] font-semibold" : "text-[var(--neutral-500)]"
          }`;
          const inner = (
            <>
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </>
          );
          return item.href.startsWith("/playground") ? (
            <a key={item.href} href={item.href} className={classes}>
              {inner}
            </a>
          ) : (
            <Link key={item.href} href={item.href} className={classes}>
              {inner}
            </Link>
          );
        })}
      </nav>

      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
