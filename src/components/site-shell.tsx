import Link from "next/link";
import { Navigation } from "@/components/navigation";

export function SiteShell({ children }: { children: React.ReactNode }) { return <><header className="site-header"><div className="shell header-inner"><Link className="wordmark" href="/" aria-label="Rallii Green home"><span>Rallii</span> Green</Link><Navigation /></div></header><div className="mobile-bar"><Link className="wordmark" href="/"><span>Rallii</span> Green</Link><span className="family-mark">Rail · Green · Trail · Snow</span></div>{children}<footer><div className="shell"><p><b>Rallii</b> — extraordinary ways to experience a place.</p><p>Green is an editorial discovery guide. Operational details should be confirmed with the course.</p></div></footer><Navigation mobile /></>; }
