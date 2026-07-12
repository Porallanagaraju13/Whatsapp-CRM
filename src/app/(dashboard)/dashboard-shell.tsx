"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MessageSquare } from "lucide-react";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { PresenceHeartbeat } from "@/components/presence/presence-heartbeat";
import { cn } from "@/lib/utils";

// Auth-gated dashboard shell. Extracted from the layout so the layout
// itself can stay a server component and export metadata (noindex) —
// client components can't export Next's metadata object.

function DashboardShellInner({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const isFullBleedWorkspace = pathname === "/inbox";

  // Sidebar drawer state — only used on mobile. On lg+ the sidebar is
  // always visible and this stays at `false` (ignored by the component).
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="app-shell flex h-dvh items-center justify-center bg-background">
        <div className="app-surface flex flex-col items-center gap-4 px-8 py-7">
          <div className="relative flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
            <MessageSquare className="size-5" />
            <span className="absolute -inset-1 -z-10 animate-ping rounded-[1.15rem] bg-primary/20" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-foreground">Opening workspace</p>
            <p className="mt-1 text-xs text-muted-foreground">Loading your latest customer activity…</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="app-shell flex h-dvh overflow-hidden bg-background">
      <a
        href="#main-content"
        className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      {/* Reports this tab's online/away presence once we know a user is
          signed in. Headless — renders nothing. */}
      <PresenceHeartbeat />
      <Sidebar open={sidebarOpen} onClose={closeSidebar} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          sidebarOpen={sidebarOpen}
          onOpenSidebar={() => setSidebarOpen(true)}
        />
        {/* Thinner horizontal padding on mobile so cards have room to breathe. */}
        <main
          id="main-content"
          tabIndex={-1}
          className={cn(
            "app-main flex-1 overflow-y-auto outline-none",
            isFullBleedWorkspace ? "p-0" : "p-4 sm:p-6 lg:p-8",
          )}
        >
          <div
            key={pathname}
            className={cn(
              "route-transition h-full w-full",
              !isFullBleedWorkspace && "mx-auto max-w-[1600px]",
            )}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <DashboardShellInner>{children}</DashboardShellInner>
    </AuthProvider>
  );
}
