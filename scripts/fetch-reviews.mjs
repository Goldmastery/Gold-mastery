// Descarga las reseñas públicas del producto de Whop y las guarda en data/reviews.json.
// Lo ejecuta la tarea diaria de GitHub (.github/workflows/reviews.yml).
// Si Whop pide clave, se lee de la variable WHOP_API_KEY (secreto de GitHub), nunca del navegador.
import { writeFile } from "node:fs/promises";

const PRODUCT_ID = process.env.WHOP_PRODUCT_ID || "prod_h9eX04lVFlkws";
const PRODUCT_URL = "https://whop.com/limitlessgold/products/cghlimitless/";
const API = process.env.WHOP_API_URL || "https://api.whop.com/api/v1/reviews";
const OUT = new URL("../data/reviews.json", import.meta.url);

const headers = { Accept: "application/json" };
if (process.env.WHOP_API_KEY) headers.Authorization = `Bearer ${process.env.WHOP_API_KEY}`;

const all = [];
let after = null;
for (let page = 0; page < 50; page++) {
  const params = new URLSearchParams({ product_id: PRODUCT_ID, first: "100", order: "created_at", direction: "desc" });
  if (after) params.set("after", after);
  const res = await fetch(`${API}?${params}`, { headers });
  if (!res.ok) {
    console.error(`Whop respondió ${res.status}: ${await res.text()}`);
    process.exit(1);
  }
  const body = await res.json();
  all.push(...(body.data || []));
  if (!body.page_info?.has_next_page) break;
  after = body.page_info.end_cursor;
}

if (all.length === 0) {
  console.error("Whop no devolvió reseñas; se mantiene el archivo actual.");
  process.exit(1);
}

const count = all.length;
const average = Math.round((all.reduce((s, r) => s + (Number(r.stars) || 0), 0) / count) * 10) / 10;

const reviews = all
  .filter((r) => (r.description || r.title || "").trim().length > 0)
  .map((r) => ({
    name: r.user?.name || r.user?.username || "Miembro",
    username: r.user?.username || null,
    stars: Number(r.stars) || null,
    text: [r.title, r.description].filter(Boolean).join(" · ").trim(),
    date: r.published_at || r.created_at,
  }));

const data = { updated_at: new Date().toISOString(), product_url: PRODUCT_URL, average, count, reviews };
await writeFile(OUT, JSON.stringify(data, null, 2) + "\n");
console.log(`Guardadas ${reviews.length} reseñas con texto (de ${count}), media ${average}.`);
