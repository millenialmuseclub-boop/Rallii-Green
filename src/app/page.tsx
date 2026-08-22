import Link from "next/link";
import { CourseVisual } from "@/components/course-visual";
import { DiscoverCatalogue } from "@/components/discover-catalogue";
import { LibraryActions } from "@/components/library-actions";
import { publishedCollections } from "@/data/collections";
import { publishedCourses } from "@/data/courses";
import { publishedDestinations } from "@/data/destinations";
import { publishedTrips } from "@/data/trips";
import { courseOfTheDay } from "@/lib/course-discovery";
import type { Setting } from "@/types/course";

type Props = { searchParams: Promise<{ setting?: string; page?: string }> };
export default async function DiscoverPage({ searchParams }: Props) {
  const params = await searchParams;
  const allowed = ["coastal", "links", "forest", "desert", "mountain", "parkland", "tropical"];
  const initialSetting = (allowed.includes(params.setting ?? "") ? params.setting : "all") as Setting | "all";
  const initialPage = Math.max(1, Number(params.page) || 1);
  const featured = publishedCourses[0];
  const today = courseOfTheDay(publishedCourses, new Date().toISOString().slice(0, 10)) ?? featured;
  const highlights = [
    { href: `/trips/${publishedTrips[0].slug}`, course: publishedCourses.find((item) => item.slug === publishedTrips[0].stops[0].courseSlug)!, eyebrow: "Green Trips", title: publishedTrips[0].title, meta: `${publishedTrips[0].duration} · ${publishedTrips[0].stops.length} courses` },
    { href: `/destinations/${publishedDestinations[0].slug}`, course: publishedCourses.find((item) => item.slug === publishedDestinations[0].courseSlugs[0])!, eyebrow: "Destinations", title: publishedDestinations[0].name, meta: `${publishedDestinations.length} prepared places` },
    { href: `/collections/${publishedCollections[0].slug}`, course: publishedCourses.find((item) => item.slug === publishedCollections[0].courseSlugs[0])!, eyebrow: "Collections", title: publishedCollections[0].title, meta: `${publishedCollections.length} editorial paths` },
    { href: `/courses/${today.slug}`, course: today, eyebrow: "Course of the day", title: today.name, meta: "A daily editorial invitation" },
  ];
  return <main>
    <section className="opening opening--compact shell"><div className="family-kicker"><span>Rallii Green</span><a href="https://jordypop.vercel.app/">Rallii Family ↗</a></div><div className="opening-grid"><div className="opening-copy"><p className="eyebrow">Remarkable places to play</p><h1>Find the round worth the journey.</h1><p>Golf through travel, geography and architecture—not scores, feeds or tee-time inventory.</p><div className="opening-actions"><Link className="primary-button" href="#catalogue">Find a course</Link><Link className="text-button" href="/plan">Open Plan →</Link></div></div><div className="featured featured--compact"><CourseVisual course={featured} hero /><div className="featured-copy"><p className="eyebrow">Featured · {featured.location.region}</p><h2>{featured.name}</h2><p className="headline">{featured.editorial.headline}</p><LibraryActions slug={featured.slug} /></div></div></div></section>
    <nav className="discover-hub shell" aria-label="Explore Rallii Green">{highlights.map((item) => <Link href={item.href} key={item.eyebrow}><CourseVisual course={item.course} compact /><div><p className="eyebrow">{item.eyebrow}</p><h2>{item.title}</h2><span>{item.meta} →</span></div></Link>)}</nav>
    <DiscoverCatalogue courses={publishedCourses} destinations={publishedDestinations} initialSetting={initialSetting} initialPage={initialPage} />
  </main>;
}
