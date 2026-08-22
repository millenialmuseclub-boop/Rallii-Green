import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = { title: { default: "Rallii Green — Remarkable Places to Play", template: "%s | Rallii Green" }, description: "Discover remarkable golf courses, understand what makes them worth playing, and remember the places you have played.", applicationName: "Rallii Green", manifest: "/manifest.webmanifest", appleWebApp: { capable: true, title: "Rallii Green", statusBarStyle: "black-translucent" } };
export const viewport: Viewport = { themeColor: "#173f32", width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" data-scroll-behavior="smooth"><body><SiteShell>{children}</SiteShell></body></html>; }
