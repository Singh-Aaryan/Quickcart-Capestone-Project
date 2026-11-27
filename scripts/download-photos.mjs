// Run:  npm run photos
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import products from "../src/data/products.js";

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "products");
const UA = { "User-Agent": "InstamartCloneStudentProject/1.0 (learning project)" };
const slug = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const QUERY = {
  "Apple Shimla": "red apple fruit",
  "Banana Robusta": "bananas bunch",
  "Orange Nagpur": "oranges fruit",
  "Green Grapes Seedless": "green grapes",
  "Pomegranate": "pomegranate fruit",
  "Tomato Hybrid": "tomatoes",
  "Green Capsicum": "green bell pepper",
  "Carrot Orange": "carrots",
  "Coriander Leaves": "coriander leaves bunch",
  "Amul Taaza Toned Milk": "Amul milk pouch",
  "Amul Butter Pasteurised": "Amul butter",
  "Amul Processed Cheese Slices": "cheese slices",
  "Farm Fresh White Eggs": "eggs",
  "Amul Masti Dahi": "dahi curd bowl",
  "Amul Fresh Paneer": "paneer",
  "Britannia Sandwich Bread": "sandwich bread loaf",
  "Brown Bread": "brown bread loaf",
  "Pav": "pav bread rolls",
  "Britannia Rusk": "rusk toast",
  "Lay's India's Magic Masala": "Lay's chips packet India",
  "Kurkure Masala Munch": "Kurkure snack",
  "Parle-G Gold Biscuits": "Parle-G biscuits",
  "Cadbury Dairy Milk": "Cadbury Dairy Milk chocolate",
  "Haldiram's Aloo Bhujia": "aloo bhujia",
  "Maggi 2-Minute Noodles": "Maggi noodles packet",
  "Real Fruit Power Orange Juice": "orange juice carton",
  "Coca-Cola": "Coca-Cola bottle",
  "Tata Tea Gold": "Tata Tea packet",
  "Nescafe Classic Coffee": "Nescafe coffee jar",
  "Bisleri Mineral Water": "Bisleri water bottle",
  "India Gate Basmati Rice": "basmati rice",
  "Aashirvaad Shudh Atta": "Aashirvaad atta",
  "Toor Dal": "toor dal pigeon pea",
  "Fortune Sunlite Sunflower Oil": "sunflower oil bottle",
  "Tata Salt": "Tata Salt packet",
  "Madhur Sugar": "sugar crystals",
  "Barilla Penne Pasta": "penne pasta",
  "Colgate Strong Teeth Toothpaste": "Colgate toothpaste",
  "Dove Cream Beauty Bathing Bar": "Dove soap bar",
  "Dettol Original Handwash": "Dettol handwash",
};

async function getJson(url) {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}

async function fromCommons(q) {
  const url =
    "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search" +
    `&gsrnamespace=6&gsrlimit=8&gsrsearch=${encodeURIComponent(q + " filetype:bitmap")}` +
    "&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=500";
  const data = await getJson(url);
  const pages = Object.values(data.query?.pages || {}).sort((a, b) => a.index - b.index);
  for (const p of pages) {
    const i = p.imageinfo?.[0];
    if (i && /jpeg|png/.test(i.mime) && i.width >= 300 && i.height >= 300) {
      return { url: i.thumburl || i.url, source: "Wikimedia Commons", title: p.title };
    }
  }
  return null;
}

async function fromOpenverse(q) {
  const data = await getJson(
    `https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=6&mature=false`
  );
  const hit = (data.results || []).find((x) => x.thumbnail || x.url);
  return hit ? { url: hit.thumbnail || hit.url, source: "Openverse", title: hit.title } : null;
}

async function download(url, file) {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`download ${r.status}`);
  await fs.writeFile(file, Buffer.from(await r.arrayBuffer()));
}

await fs.mkdir(OUT, { recursive: true });
const rows = [];

for (const p of products) {
  const file = path.join(OUT, `${slug(p.name)}.jpg`);
  const exists = await fs.access(file).then(() => true, () => false);
  if (exists) {
    console.log(`= ${p.name} (already there, skipped)`);
    rows.push({ p, note: "already there" });
    continue;
  }
  const q = QUERY[p.name] || p.name;
  let found = null;
  try { found = await fromCommons(q); } catch (e) { console.log("  commons error:", e.message); }
  if (!found) { try { found = await fromOpenverse(q); } catch (e) { console.log("  openverse error:", e.message); } }
  if (!found) { console.log(`x ${p.name}  -> nothing found, emoji will stay`); rows.push({ p, note: "NOT FOUND" }); continue; }
  try {
    await download(found.url, file);
    console.log(`+ ${p.name}  <- ${found.source}: ${found.title}`);
    rows.push({ p, note: `${found.source}: ${found.title}` });
  } catch (e) {
    console.log(`x ${p.name}  -> ${e.message}`);
    rows.push({ p, note: "download failed" });
  }
  await sleep(400);
}

const html = `<!doctype html><meta charset="utf-8"><title>Photo report</title>
<style>body{font-family:Arial;margin:20px}.g{display:grid;grid-template-columns:repeat(auto-fill,180px);gap:14px}
.c{border:1px solid #ddd;border-radius:10px;padding:8px;font-size:12px}.c img{width:100%;height:150px;object-fit:cover;border-radius:8px;background:#eee}</style>
<h2>Check every photo. Wrong one? Delete that file in public/products and run "npm run photos" again.</h2>
<div class="g">${rows.map(({ p, note }) => `<div class="c"><img src="${slug(p.name)}.jpg" onerror="this.alt='MISSING'"><b>${p.name}</b><br>${slug(p.name)}.jpg<br><i>${note}</i></div>`).join("")}</div>`;
await fs.writeFile(path.join(OUT, "_report.html"), html);
console.log("\nDone. Open public/products/_report.html in your browser to check the photos.");