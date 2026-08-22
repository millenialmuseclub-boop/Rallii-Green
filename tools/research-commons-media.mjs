import { writeFile } from "node:fs/promises";

const targets = [
  ["bethpage-black", "Bethpage Black golf course"], ["chambers-bay", "Chambers Bay golf course"], ["pasatiempo", "Pasatiempo Golf Club"],
  ["royal-dornoch-championship", "Royal Dornoch golf course"], ["kapalua-plantation", "Kapalua Plantation golf course"], ["mauna-kea", "Mauna Kea golf course"],
  ["royal-county-down", "Royal County Down golf course"], ["royal-portrush-dunluce", "Royal Portrush golf course"], ["ballybunion-old", "Ballybunion golf course"],
  ["lahinch-old", "Lahinch golf course"], ["portmarnock-championship", "Portmarnock golf course"], ["royal-birkdale", "Royal Birkdale golf course"],
  ["royal-liverpool", "Royal Liverpool golf course"], ["royal-porthcawl", "Royal Porthcawl golf course"], ["troia", "Troia golf course Portugal"],
  ["west-cliffs", "West Cliffs golf course Portugal"], ["le-golf-national-albatros", "Le Golf National Albatros"], ["marco-simone", "Marco Simone golf course"],
  ["royal-melbourne-west", "Royal Melbourne golf course"], ["kingston-heath", "Kingston Heath golf course"], ["cape-wickham", "Cape Wickham golf course"],
  ["cape-kidnappers", "Cape Kidnappers golf course"], ["kawana-fuji", "Kawana golf course Fuji"], ["leopard-creek", "Leopard Creek golf course"],
  ["pinehurst-no-2", "Pinehurst No. 2 golf course"], ["harbour-town", "Harbour Town Golf Links"], ["kiawah-ocean", "Kiawah Ocean Course"],
  ["torrey-pines-north", "Torrey Pines golf course"], ["old-macdonald", "Old Macdonald golf course Bandon"], ["bandon-dunes", "Bandon Dunes golf course"]
];

const strip = (value = "") => value.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " ").replace(/\s+/g, " ").trim();
const output = [];
for (const [slug, query] of targets) {
  const params = new URLSearchParams({ action: "query", generator: "search", gsrsearch: `File:${query}`, gsrnamespace: "6", gsrlimit: "5", prop: "imageinfo", iiprop: "url|size|extmetadata", iiurlwidth: "1600", format: "json", origin: "*" });
  let data;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers: { "user-agent": "RalliiGreen/1.0 media-rights-research" } });
    const body = await response.text();
    if (response.ok && body.startsWith("{")) { data = JSON.parse(body); break; }
    await new Promise((resolve) => setTimeout(resolve, 2500 * (attempt + 1)));
  }
  if (!data) { output.push({ slug, query, candidates: [], error: "Commons rate limit" }); continue; }
  const candidates = Object.values(data.query?.pages ?? {}).sort((a, b) => a.index - b.index).map((page) => {
    const info = page.imageinfo?.[0] ?? {}; const meta = info.extmetadata ?? {};
    return { title: page.title, descriptionUrl: info.descriptionurl, downloadUrl: info.thumburl ?? info.url, width: info.thumbwidth ?? info.width, height: info.thumbheight ?? info.height, originalWidth: info.width, originalHeight: info.height, originalSize: info.size, description: strip(meta.ImageDescription?.value), categories: meta.Categories?.value, creator: strip(meta.Artist?.value), license: meta.LicenseShortName?.value, licenseUrl: meta.LicenseUrl?.value };
  });
  output.push({ slug, query, candidates });
  await new Promise((resolve) => setTimeout(resolve, 900));
}
await writeFile("tools/commons-candidates.json", JSON.stringify(output, null, 2));
console.log(`Wrote ${output.length} research groups.`);
