import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest { return { name: "Rallii Green", short_name: "Green", description: "Discover remarkable places to play.", start_url: "/", display: "standalone", background_color: "#f4f1e8", theme_color: "#173f32", orientation: "any" }; }
