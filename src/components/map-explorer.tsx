"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CourseMap } from "@/components/course-map";
import { CourseVisual } from "@/components/course-visual";
import type { Course, Destination } from "@/types/course";

export function MapExplorer({ courses, destinations }: { courses: Course[]; destinations: Destination[] }) {
  const [destination, setDestination] = useState("all");
  const [country, setCountry] = useState("all");
  const countries = useMemo(() => Array.from(new Set(courses.map((course) => course.location.country))).sort(), [courses]);
  const shown = courses.filter((course) => (destination === "all" || course.destinationSlug === destination) && (country === "all" || course.location.country === country));
  const reset = () => { setDestination("all"); setCountry("all"); };
  return <><div className="map-controls"><label>Destination<select value={destination} onChange={(event) => setDestination(event.target.value)}><option value="all">All destinations</option>{destinations.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label><label>Country<select value={country} onChange={(event) => setCountry(event.target.value)}><option value="all">All countries</option>{countries.map((item) => <option key={item} value={item}>{item}</option>)}</select></label><button type="button" onClick={reset} disabled={destination === "all" && country === "all"}>Reset</button><p aria-live="polite">{shown.length} {shown.length === 1 ? "course" : "courses"}</p></div>{shown.length ? <CourseMap courses={shown} /> : <div className="empty-state"><h2>No courses in this view.</h2><button type="button" onClick={reset}>Reset map filters</button></div>}<details className="map-course-list"><summary>Accessible course list <span>{shown.length}</span></summary><div>{shown.map((course) => <article key={course.slug}><CourseVisual course={course} compact /><div><p className="eyebrow">{course.location.region}</p><h3><Link href={`/courses/${course.slug}`}>{course.name}</Link></h3><p>{course.editorial.shortDescription}</p><div><Link href={`/courses/${course.slug}`}>Profile</Link><Link href={`/plan?course=${course.slug}`}>Plan</Link></div></div></article>)}</div></details></>;
}
