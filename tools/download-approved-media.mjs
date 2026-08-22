import { mkdir, writeFile } from "node:fs/promises";
import { basename, extname } from "node:path";
import candidates from "./commons-candidates.json" with { type: "json" };

const approved = { "bethpage-black": 0, "chambers-bay": 4, "royal-dornoch-championship": 0, "royal-county-down": 1, "royal-portrush-dunluce": 0, "lahinch-old": 1, "royal-porthcawl": 1, "kiawah-ocean": 1 };
const records = [];
for (const [slug, index] of Object.entries(approved)) {
  const item = candidates.find((group) => group.slug === slug)?.candidates[index];
  if (!item?.downloadUrl || !item.licenseUrl || !item.creator) throw new Error(`Incomplete approval metadata for ${slug}`);
  const extension = extname(new URL(item.downloadUrl).pathname).toLowerCase() || ".jpg";
  const safeExtension = [".jpg", ".jpeg", ".png", ".webp"].includes(extension) ? extension : ".jpg";
  const directory = `public/images/courses/${slug}`;
  const path = `${directory}/hero${safeExtension}`;
  await mkdir(directory, { recursive: true });
  let response;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    response = await fetch(item.downloadUrl, { headers: { "user-agent": "RalliiGreen/1.0 approved-media-download" } });
    if (response.ok) break;
    await new Promise((resolve) => setTimeout(resolve, 3000 * (attempt + 1)));
  }
  if (!response?.ok) throw new Error(`Download failed for ${slug}: ${response?.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  await writeFile(path, bytes);
  records.push({ slug, src: path.replace(/^public/, "").replaceAll("\\", "/"), fileSize: bytes.length, ...item, localName: basename(path) });
  await new Promise((resolve) => setTimeout(resolve, 1200));
}
await writeFile("tools/approved-media.json", JSON.stringify(records, null, 2));
console.log(`Downloaded ${records.length} approved images.`);
