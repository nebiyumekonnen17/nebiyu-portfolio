import type { Metadata } from "next";
import { PortfolioHome } from "@/components/home/PortfolioHome";
import { absoluteUrl } from "@/lib/config";

export const metadata: Metadata = { alternates: { canonical: absoluteUrl() } };
export default function Home() { return <PortfolioHome />; }
