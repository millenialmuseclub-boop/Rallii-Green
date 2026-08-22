import { MapExplorer } from "@/components/map-explorer";
import { publishedCourses } from "@/data/courses";
import {publishedDestinations}from"@/data/destinations";
export const metadata = { title: "Map" };
export default function MapPage() { return <main className="screen shell"><div className="screen-intro"><p className="eyebrow">Explore geography</p><h1>Fifty courses, made legible.</h1><p>Clusters keep the global view calm. Filter by destination or country, then open a course directly—or use the complete accessible list below the map.</p></div><MapExplorer courses={publishedCourses} destinations={publishedDestinations}/></main>; }
