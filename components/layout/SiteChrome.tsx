"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname() || "";
  const [isLinksHostname, setIsLinksHostname] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    setIsLinksHostname(window.location.hostname.toLowerCase() === "links.nebiyumekonnen.com");
    try { if (localStorage.getItem("portfolio-theme") === "light") setTheme("light"); } catch {}
  }, []);
  if (isLinksHostname || path === "/links" || path.startsWith("/links/")) {
    return <main id="main-content" className="flex-1">{children}</main>;
  }
  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("portfolio-theme", next); } catch {}
  }
  return (
    <div id="portfolio-shell" className="portfolio-v2 flex min-h-screen flex-1 flex-col" data-theme={theme}>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main id="main-content" className="flex-1 portfolio-content">{children}</main>
      <Footer />
    </div>
  );
}
