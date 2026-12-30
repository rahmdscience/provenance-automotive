import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { requireAdminPage } from "@/lib/cms/auth";
import { logoutAction } from "./actions";
import { AdminNav } from "./AdminNav";

export const instant = false;

export const metadata: Metadata = {
  title: {
    default: "Meja Editorial",
    template: "%s · Meja Editorial PROVENANCE",
  },
  robots: { index: false, follow: false },
};

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdminPage();

  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-paper">
      <header className="sticky top-0 z-40 border-b border-ink/20 bg-paper/95 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="flex items-center gap-2.5">
              <span
                aria-hidden
                className="flex h-8 w-8 items-center justify-center bg-ink font-display text-[16px] font-semibold leading-none text-ivory"
              >
                PR
              </span>
              <span className="flex flex-col">
                <span className="font-display text-[15px] font-semibold uppercase leading-none tracking-[0.08em] text-ink">
                  Meja Editorial
                </span>
                <span className="mt-1 font-mono text-[8.5px] uppercase leading-none tracking-[0.2em] text-muted">
                  UNDER THE HOOD · CMS
                </span>
              </span>
            </Link>
            <AdminNav />
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/under-the-hood"
              target="_blank"
              className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/70 transition-colors hover:text-red sm:inline-flex"
            >
              Lihat arsip
              <ExternalLink size={12} strokeWidth={1.75} aria-hidden />
            </Link>
            <span className="hidden font-mono text-[10px] text-muted lg:inline">{session.email}</span>
            <form action={logoutAction}>
              <button type="submit" className="admin-btn px-2.5 py-1.5">
                <LogOut size={12} strokeWidth={1.75} aria-hidden />
                Keluar
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1500px] flex-1 px-4 py-7 sm:px-6 sm:py-9">{children}</div>
    </div>
  );
}
