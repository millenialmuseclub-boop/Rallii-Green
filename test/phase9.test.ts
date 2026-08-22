import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { publishedCourses } from "../src/data/courses.ts";
import { courseMedia } from "../src/data/media.ts";
import { coursesToFeatureCollection } from "../src/lib/course-geojson.ts";
import { courseRegionFor, courseRegions } from "../src/lib/course-regions.ts";

test("map cluster input contains one valid point per published course", () => {
  const collection = coursesToFeatureCollection(publishedCourses);
  assert.equal(collection.features.length, publishedCourses.length);
  assert.equal(new Set(collection.features.map((feature) => feature.properties.slug)).size, publishedCourses.length);
  assert.ok(collection.features.every((feature) => feature.geometry.coordinates.every(Number.isFinite)));
});

test("published media records have complete local rights data and bounded files", () => {
  const ids = new Set<string>();
  for (const media of courseMedia.filter((item) => item.status === "published")) {
    assert.ok(!ids.has(media.id)); ids.add(media.id);
    assert.ok(media.attribution && media.creator && media.license && media.licenseUrl && media.sourceUrl);
    const path = join(process.cwd(), "public", media.src);
    assert.ok(existsSync(path));
    const actualSize = statSync(path).size;
    assert.ok(actualSize <= 2_000_000, `${media.id} exceeds 2 MB`);
    assert.equal(media.fileSize, actualSize, `${media.id} file-size registry drift`);
  }
});

test("Discover uses bounded geographic chapters without pagination or infinite loading", () => {
  const source = readFileSync(join(process.cwd(), "src/components/discover-catalogue.tsx"), "utf8");
  assert.match(source, /The Green atlas/);
  assert.match(source, /courseRegionFor/);
  assert.match(source, /getCourseMedia/);
  assert.doesNotMatch(source, /paginate|catalogue-pagination|IntersectionObserver|infinite|Show All/i);
});

test("documentary photography covers at least twenty-seven exact course records", () => {
  const published = courseMedia.filter((item) => item.status === "published");
  assert.ok(published.length >= 27);
  assert.equal(new Set(published.map((item) => item.courseSlug)).size, published.length);
  assert.ok(published.every((item) => publishedCourses.some((course) => course.slug === item.courseSlug)));
});

test("editorial pages share a photographic magazine cover", () => {
  for (const file of ["src/app/destinations/[slug]/page.tsx", "src/app/collections/[slug]/page.tsx", "src/app/trips/[slug]/page.tsx"]) {
    assert.match(readFileSync(join(process.cwd(), file), "utf8"), /MagazineHero/);
  }
});

test("geographic atlas assigns every course to one non-empty region", () => {
  const assigned = publishedCourses.map(courseRegionFor);
  assert.equal(assigned.length, 50);
  assert.ok(assigned.every((region) => courseRegions.includes(region)));
  for (const region of courseRegions) assert.ok(assigned.includes(region), `${region} is empty`);
});
