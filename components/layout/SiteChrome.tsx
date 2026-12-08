"use client";
import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

type Theme = "dark" | "light";
const themeKey = "portfolio-theme";
const themeEvent = "portfolio-theme-change";
let currentTheme: Theme = "dark";

function readTheme(): Theme {
  try { return localStorage.getItem(themeKey) === "light" ? "light" : "dark"; }
  catch { return currentTheme; }
}
function subscribeTheme(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(themeEvent, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(themeEvent, notify);
  };
}
function readHostname() {
  return window.location.hostname.toLowerCase() === "links.nebiyumekonnen.com";
}
function subscribeHostname() { return () => {}; }
function serverHostname() { return false; }
function serverTheme(): Theme { return "dark"; }

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "";
  const isLinksHostname = useSyncExternalStore(subscribeHostname, readHostname, serverHostname);
  const theme = useSyncExternalStore(subscribeTheme, readTheme, serverTheme);
  if (isLinksHostname || path === "/links" || path.startsWith("/links/")) {
    return <main id="main-content" className="flex-1">{children}</main>;
  }
  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    currentTheme = next;
    try { localStorage.setItem(themeKey, next); } catch {}
    window.dispatchEvent(new Event(themeEvent));
  }
  return (
    <div id="portfolio-shell" className="portfolio-v2 flex min-h-screen flex-1 flex-col" data-theme={theme}>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main id="main-content" className="flex-1 portfolio-content">{children}</main>
      <Footer />
    </div>
  );
}
