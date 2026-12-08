"use client";
import { useCallback, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sun, Moon, ArrowUpRight } from "lucide-react";
import { MobileNav } from "./MobileNav";
import { primaryNav } from "@/data/nav";
import { siteConfig } from "@/lib/config";

export function Header({ theme, toggleTheme }: { theme: "dark" | "light"; toggleTheme: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <header className="portfolio-site-header sticky top-0 z-40 border-b border-border bg-bg">
      <div className="mx-auto flex min-h-[68px] max-w-[1280px] items-center justify-between gap-3 px-5 lg:px-10">
        <Link href="/" aria-label="Nebiyu Mekonnen, home" className="portfolio-mark shrink-0 text-gold">NM<span className="text-fg">.</span></Link>
        <nav className="hidden min-[900px]:flex items-center gap-4 xl:gap-6" aria-label="Primary">
          {primaryNav.filter(item => item.href !== "/").map(item => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`portfolio-nav-link text-sm font-medium ${active ? "text-gold" : "text-fg-muted"}`}>{item.label}</Link>;
          })}
          <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} className={`portfolio-nav-link text-sm font-medium ${pathname === "/contact" ? "text-gold" : "text-fg-muted"}`}>Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleTheme} className="portfolio-icon-button" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>{theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}</button>
          {siteConfig.resumeUrl && <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer" className="hidden min-[900px]:inline-flex items-center gap-2 rounded-lg border border-border-strong px-4 py-2.5 text-sm font-semibold text-fg hover:border-gold">Résumé <ArrowUpRight size={15} /></a>}
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-navigation" className="portfolio-icon-button min-[900px]:hidden"><Menu size={22} /></button>
        </div>
      </div>
      <MobileNav open={open} onClose={close} />
    </header>
  );
}
