import assert from "node:assert/strict";
const base = (process.argv[2] ?? "http://localhost:4180").replace(/\/$/, "");
async function read(path) {
  const response = await fetch(base + path, {
    signal: AbortSignal.timeout(45000),
  });
  assert.equal(response.status, 200, `${path} HTTP status`);
  return response;
}
const html = await (await read("/")).text();
assert.ok(
  html.includes("portfolio-geospatial-work"),
  "Latest portfolio release marker is missing",
);
const assets = [...html.matchAll(/(?:src|href)="([^\"]+\.(?:js|css))"/g)].map(
  (match) => match[1],
);
assert.ok(assets.length >= 2, "Production JS/CSS assets are missing");
await Promise.all(
  assets.map(async (asset) => {
    const body = await (await read(asset)).text();
    if (asset.endsWith(".js")) {
      assert.ok(
        body.includes("Gradient descent lab"),
        "Built main script is missing the lab",
      );
      assert.ok(
        body.includes("EchoMind"),
        "Built main script is missing applied ML content",
      );
    }
  }),
);
const experience = await (await read("/api/experience")).json();
assert.ok(
  experience.some((item) => item.organization === "Whollar"),
  "Whollar experience missing",
);
const projects = await (await read("/api/projects")).json();
for (const title of [
  "GeoShift",
  "Multimodal Property Valuation",
  "Nexus Agile",
  "TrafficPulse",
  "MindSettler",
  "ShieldGrant",
  "Music CLI",
  "Local LLM Instrumentation",
  "Dynamic EV Tariff Optimization",
  "Stochastic Interest Rate Modelling",
  "Vid2Article",
]) {
  assert.ok(
    projects.some((item) => item.title === title),
    `${title} API record missing`,
  );
}
assert.ok(
  projects.some((item) => item.title === "EchoMind"),
  "EchoMind API record missing",
);
await Promise.all(
  [
    "/resumes/Siddhartha_Goswami_Software.pdf",
    "/resumes/Siddhartha_Goswami_ML_Research.pdf",
    "/resumes/Siddhartha_Goswami_Systems.pdf",
    "/api/resume?download=1",
  ].map(async (path) => {
    const r = await read(path);
    const bytes = new Uint8Array(await r.arrayBuffer());
    assert.equal(
      new TextDecoder().decode(bytes.slice(0, 5)),
      "%PDF-",
      `${path} PDF signature`,
    );
  }),
);
await Promise.all(
  ["/favicon.svg", "/social-preview.png", "/robots.txt", "/sitemap.xml", "/projects/nexus-agile.webp", "/projects/trafficpulse.webp", "/projects/mindsettler.webp"].map(
    read,
  ),
);
console.log(
  `PASS ${base}: current release, production assets, labs, applied ML content, APIs, all PDFs and sharing assets.`,
);
