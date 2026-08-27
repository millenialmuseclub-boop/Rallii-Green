import Link from "next/link";
import { CourseVisual } from "@/components/course-visual";
import { DiscoverCatalogue } from "@/components/discover-catalogue";
import { LibraryActions } from "@/components/library-actions";
import { publishedCollections } from "@/data/collections";
import { publishedCourses } from "@/data/courses";
import { publishedDestinations } from "@/data/destinations";
import { publishedTrips } from "@/data/trips";
import { firstPhotographedSlug } from "@/data/media";
import type { Setting } from "@/types/course";

type Props = { searchParams: Promise<{ setting?: string; page?: string }> };
export default async function DiscoverPage({ searchParams }: Props) {
  const params = await searchParams;
  const allowed = ["coastal", "links", "forest", "desert", "mountain", "parkland", "tropical"];
  const initialSetting = (allowed.includes(params.setting ?? "") ? params.setting : "all") as Setting | "all";
  const initialPage = Math.max(1, Number(params.page) || 1);
  const featured = publishedCourses[0];
  const trip = publishedTrips[1]; const destination = publishedDestinations[2]; const collection = publishedCollections[3];
  const highlights = [
    { href: `/trips/${trip.slug}`, courseSlug: firstPhotographedSlug(trip.stops.map((stop) => stop.courseSlug)), eyebrow: "Green Trips", title: trip.title, meta: `${trip.duration} · ${trip.stops.length} courses` },
    { href: `/destinations/${destination.slug}`, courseSlug: firstPhotographedSlug(destination.courseSlugs), eyebrow: "Destinations", title: destination.name, meta: `${publishedDestinations.length} prepared places` },
    { href: `/collections/${collection.slug}`, courseSlug: firstPhotographedSlug(collection.courseSlugs), eyebrow: "Collections", title: collection.title, meta: `${publishedCollections.length} editorial paths` },
  ].map((item) => ({ ...item, course: publishedCourses.find((course) => course.slug === item.courseSlug)! }));
  return <main>
    <section className="opening opening--compact shell"><div className="family-kicker"><span>Rallii Green</span><a href="https://jordypop.vercel.app/">Rallii Family ↗</a></div><div className="opening-grid"><div className="opening-copy"><p className="eyebrow">Remarkable places to play</p><h1>Find the round worth the journey.</h1><p>Golf through travel, geography and architecture—not scores, feeds or tee-time inventory.</p><div className="opening-actions"><Link className="primary-button" href="#catalogue">Find a course</Link><Link className="text-button" href="/plan">Open Plan →</Link></div></div><div className="featured featured--compact"><CourseVisual course={featured} hero /><div className="featured-copy"><p className="eyebrow">Featured · {featured.location.region}</p><h2>{featured.name}</h2><p className="headline">{featured.editorial.headline}</p><LibraryActions slug={featured.slug} /></div></div></div></section>
    <nav className="discover-hub discover-hub--visual shell" aria-label="Explore Rallii Green">{highlights.map((item) => <Link href={item.href} key={item.eyebrow}><CourseVisual course={item.course} compact /><div><p className="eyebrow">{item.eyebrow}</p><h2>{item.title}</h2><span>{item.meta} →</span></div></Link>)}</nav>
    <DiscoverCatalogue courses={publishedCourses} destinations={publishedDestinations} initialSetting={initialSetting} initialPage={initialPage} />
  </main>;
}
