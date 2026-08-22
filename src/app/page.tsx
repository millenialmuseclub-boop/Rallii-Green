import Link from "next/link";
import { CourseOfDay } from "@/components/course-of-day";
import { CourseVisual } from "@/components/course-visual";
import { DiscoverCatalogue } from "@/components/discover-catalogue";
import { EditorialCover } from "@/components/editorial-cover";
import { LibraryActions } from "@/components/library-actions";
import { publishedCollections } from "@/data/collections";
import { publishedCourses } from "@/data/courses";
import { publishedDestinations } from "@/data/destinations";
import {publishedTrips}from"@/data/trips";
import type { Setting } from "@/types/course";

type Props={searchParams:Promise<{setting?:string;page?:string}>};
export default async function DiscoverPage({searchParams}:Props){const params=await searchParams;const requested=params.setting;const initialPage=Math.max(1,Number(params.page)||1);const allowed=["coastal","links","forest","desert","mountain","parkland","tropical"];const initialSetting=(allowed.includes(requested??"")?requested:"all") as Setting|"all";const featured=publishedCourses[0];return <main>
  <section className="opening shell"><div className="family-kicker"><span>Rallii</span><b>Rail · Green · Trail · Snow</b></div><div className="opening-grid"><div className="opening-copy"><p className="eyebrow">Remarkable places to play</p><h1>Understand the course before you arrive.</h1><p>Golf through the lens of travel, geography and architecture—not scores, feeds or tee-time inventory.</p><div className="opening-actions"><Link className="primary-button" href={`/courses/${featured.slug}`}>Explore the featured course</Link><Link className="text-button" href="#catalogue">Browse courses ↓</Link></div></div><div className="featured"><CourseVisual course={featured} hero/><div className="featured-copy"><p className="eyebrow">Featured course · {featured.location.region}</p><h2>{featured.name}</h2><p className="headline">{featured.editorial.headline}</p><p>{featured.editorial.whyPlay}</p><LibraryActions slug={featured.slug}/></div></div></div></section>
  <section className="discover-entry shell" aria-label="Search the course catalogue"><p className="eyebrow">Fifty verified courses</p><h2>Know what kind of round you want?</h2><Link className="primary-button" href="#catalogue">Search and filter courses ↓</Link></section>
  <section className="compact-discovery shell"><div className="section-heading"><div><p className="eyebrow">Green Trips</p><h2>Courses that belong together.</h2></div><Link href="/trips">All trips →</Link></div><div className="editorial-row">{publishedTrips.slice(0,4).map(t=><EditorialCover key={t.slug} courseSlug={t.stops[0].courseSlug} href={`/trips/${t.slug}`} eyebrow={t.eyebrow} title={t.title} description={t.introduction} meta={`${t.duration} · ${t.stops.length} courses`}/>)}</div></section>
  <section className="compact-discovery compact-discovery--tint"><div className="shell"><div className="section-heading"><div><p className="eyebrow">Explore by place or idea</p><h2>Choose a geographic or editorial path.</h2></div><span><Link href="/destinations">Destinations</Link> · <Link href="/collections">Collections</Link></span></div><div className="editorial-row">{publishedDestinations.slice(0,2).map(d=><EditorialCover key={d.slug} courseSlug={d.courseSlugs[0]} href={`/destinations/${d.slug}`} eyebrow="Destination" title={d.name} description={d.shortDescription} meta={`${d.courseSlugs.length} courses`}/>)}{publishedCollections.slice(0,2).map(c=><EditorialCover key={c.slug} courseSlug={c.courseSlugs[0]} href={`/collections/${c.slug}`} eyebrow="Collection" title={c.title} description={c.shortDescription} meta={`${c.courseSlugs.length} courses`}/>)}</div></div></section>
  <CourseOfDay courses={publishedCourses}/><DiscoverCatalogue courses={publishedCourses} destinations={publishedDestinations} initialSetting={initialSetting} initialPage={initialPage}/>
</main>}
