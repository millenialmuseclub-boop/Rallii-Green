"use client";

import { useEffect, useMemo, useState } from "react";
import { CourseCard } from "@/components/course-card";
import { filterCourses } from "@/lib/course-discovery";
import { paginate } from "@/lib/pagination";
import type { AccessType, Course, Destination, Experience, Setting } from "@/types/course";

export function DiscoverCatalogue({ courses, destinations, initialSetting = "all", initialPage = 1 }: { courses: Course[]; destinations: Destination[]; initialSetting?: Setting | "all"; initialPage?: number }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(initialPage);
  const [setting, setSetting] = useState<Setting | "all">(initialSetting);
  const [access, setAccess] = useState<AccessType | "all">("all");
  const [experience, setExperience] = useState<Experience | "all">("all");
  const [destination, setDestination] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const results = useMemo(() => filterCourses(courses, { query, setting, access, experience, destination }), [courses, query, setting, access, experience, destination]);
  const view = paginate(results, page, 4);
  const active = [setting !== "all" ? setting : "", access !== "all" ? access : "", experience !== "all" ? experience : "", destination !== "all" ? destinations.find((item) => item.slug === destination)?.name ?? destination : ""].filter(Boolean);

  useEffect(() => {
    const pop = () => setPage(Math.max(1, Number(new URLSearchParams(window.location.search).get("page")) || 1));
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);

  const resetPage = () => setPage(1);
  const paramsFor = (nextPage: number) => {
    const params = new URLSearchParams();
    if (setting !== "all") params.set("setting", setting);
    if (access !== "all") params.set("access", access);
    if (experience !== "all") params.set("experience", experience);
    if (destination !== "all") params.set("destination", destination);
    if (nextPage > 1) params.set("page", String(nextPage));
    return params;
  };
  const changePage = (next: number) => {
    const bounded = Math.min(Math.max(next, 1), view.totalPages);
    setPage(bounded);
    const params = paramsFor(bounded);
    window.history.pushState(null, "", `${window.location.pathname}${params.size ? `?${params}` : ""}#catalogue`);
    document.querySelector("#catalogue")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const reset = () => {
    setQuery(""); setSetting("all"); setAccess("all"); setExperience("all"); setDestination("all"); setPage(1);
    window.history.replaceState(null, "", `${window.location.pathname}#catalogue`);
  };

  return <section className="catalogue shell" id="catalogue" aria-live="polite">
    <div className="section-heading"><div><p className="eyebrow">Curated catalogue</p><h2>Find the right kind of round.</h2></div><span>{results.length} courses</span></div>
    <label className="search"><span className="sr-only">Search courses, places, architects and collections</span><input value={query} onChange={(event) => { setQuery(event.target.value); resetPage(); }} placeholder="Search courses, places, architects…"/><button type="button" onClick={() => { setQuery(""); resetPage(); }}>{query ? "Clear" : "Search"}</button></label>
    <div className="filter-summary"><button type="button" aria-expanded={filtersOpen} aria-controls="discover-filters" onClick={() => setFiltersOpen((value) => !value)}>{filtersOpen ? "Hide filters" : "Refine this edition"}</button><span>{active.length ? active.join(" · ") : "All settings, access and destinations"}</span>{active.length ? <button type="button" onClick={reset}>Reset</button> : null}</div>
    <div className="filter-groups" id="discover-filters" hidden={!filtersOpen}><div><b>Setting</b><div className="filter-row">{(["all", "coastal", "links", "forest", "desert", "mountain", "parkland", "tropical"] as const).map((item) => <button key={item} type="button" aria-pressed={setting === item} onClick={() => { setSetting(item); resetPage(); }}>{item}</button>)}</div></div><div className="select-filters"><label>Access<select value={access} onChange={(event) => { setAccess(event.target.value as AccessType | "all"); resetPage(); }}><option value="all">All access</option><option value="public">Public</option><option value="resort">Resort</option><option value="private">Private</option></select></label><label>Experience<select value={experience} onChange={(event) => { setExperience(event.target.value as Experience | "all"); resetPage(); }}><option value="all">All experiences</option><option value="architecture">Architecture</option><option value="historic">Historic</option><option value="scenic">Scenic</option><option value="walkable">Walkable</option><option value="great-public-golf">Great public golf</option><option value="resort-golf">Resort golf</option></select></label><label>Destination<select value={destination} onChange={(event) => { setDestination(event.target.value); resetPage(); }}><option value="all">All destinations</option>{destinations.map((item) => <option value={item.slug} key={item.slug}>{item.name}</option>)}</select></label></div></div>
    {results.length ? <><div className="course-grid course-grid--edition">{view.items.map((course) => <CourseCard key={course.slug} course={course}/>)}</div><nav className="catalogue-pagination" aria-label="Course catalogue pages"><button type="button" disabled={view.page === 1} onClick={() => changePage(view.page - 1)}>← Previous</button><span>Edition {view.page} of {view.totalPages}</span><button type="button" disabled={view.page === view.totalPages} onClick={() => changePage(view.page + 1)}>Next →</button></nav></> : <div className="empty-state"><h3>No course fits that view yet.</h3><p>Try a broader place, architect or setting. Green stays deliberately curated.</p><button type="button" onClick={reset}>Reset search</button></div>}
  </section>;
}
