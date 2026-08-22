"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [{ href: "/", label: "Discover", icon: "⌁" }, { href: "/map", label: "Map", icon: "⌖" }, { href: "/compare", label: "Compare", icon: "⇄",desktopOnly:true },{href:"/plan",label:"Plan",icon:"□"}, { href: "/my-green", label: "My Green", icon: "◇" }];
export function Navigation({ mobile = false }: { mobile?: boolean }) { const path = usePathname();const visible=mobile?items.filter(i=>!i.desktopOnly):items;return <nav className={mobile ? "mobile-nav" : "desktop-nav"} aria-label={mobile ? "Mobile navigation" : "Primary navigation"}><ul>{visible.map((item) => { const active = item.href === "/" ? path === "/" : path.startsWith(item.href); return <li key={item.href}><Link href={item.href} aria-current={active ? "page" : undefined}><i aria-hidden="true">{item.icon}</i><span>{item.label}</span></Link></li>; })}</ul></nav>; }
