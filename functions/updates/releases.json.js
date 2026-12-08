import { getRepo, jsonResponse, rewriteDownloadUrl, serveManifest } from "./_shared.js";

export async function onRequestGet(context) {
  const { request, env } = context;
  const origin = new URL(request.url).origin;
  const repo = getRepo(env);
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request(request.url, { method: "GET" });

  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "amesh-edge-updater/1.0",
  };
  if (typeof env?.GITHUB_TOKEN === "string" && env.GITHUB_TOKEN.trim()) {
    headers.Authorization = `Bearer ${env.GITHUB_TOKEN.trim()}`;
  }

  try {
    const resp = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=15`, { headers });
    if (resp.ok) {
      const list = await resp.json();
      const releases = (Array.isArray(list) ? list : [])
        .filter(item => item && !item.draft)
        .map(item => ({
          tag: item.tag_name,
          name: item.name || item.tag_name,
          publishedAt: item.published_at,
          prerelease: Boolean(item.prerelease),
          body: item.body || "",
          assets: (Array.isArray(item.assets) ? item.assets : [])
            .filter(a => a && a.name && a.name !== "latest.json" && a.name !== "latest-beta.json")
            .map(a => ({
              name: a.name,
              size: a.size,
              url: rewriteDownloadUrl(a.browser_download_url, origin, repo),
            })),
        }));
      const out = jsonResponse(releases, 200, 300);
      if (cache && typeof context.waitUntil === "function") {
        context.waitUntil(cache.put(cacheKey, out.clone()));
      }
      return out;
    }
  } catch {
    // Fall back to latest.json below if GitHub API is rate-limited or unreachable.
  }

  // Fallback: wrap latest.json (zero GitHub API rate limit) into a 1-element releases array.
  const latestResp = await serveManifest(context, "stable");
  if (!latestResp.ok) return latestResp;
  const latest = await latestResp.json();
  const tag = `v${String(latest.version || "").replace(/^v/i, "")}`;
  const assets = Object.entries(latest.platforms || {}).map(([platform, info]) => ({
    name: `${platform} (${info.kind || "archive"})`,
    size: info.size,
    url: info.url,
  }));
  if (latest.downloads?.["darwin-arm64"]) {
    assets.unshift({
      name: `A.ME-${latest.version}-arm64.dmg`,
      url: latest.downloads["darwin-arm64"],
    });
  }
  return jsonResponse(
    [{
      tag,
      name: `A.ME ${tag}`,
      publishedAt: latest.releaseDate,
      prerelease: latest.channel === "beta",
      body: latest.notes || "",
      assets,
    }],
    200,
    120,
  );
}
