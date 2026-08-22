import { MapExplorer } from "@/components/map-explorer";
import { publishedCourses } from "@/data/courses";
import {publishedDestinations}from"@/data/destinations";
export const metadata = { title: "Map" };
export default function MapPage() { return <main className="screen shell map-screen"><div className="screen-intro"><p className="eyebrow">Explore geography</p><h1>The atlas, made legible.</h1><p>Move through the world by region, destination, or country, then open a course directly from the map.</p></div><MapExplorer courses={publishedCourses} destinations={publishedDestinations}/></main>; }
