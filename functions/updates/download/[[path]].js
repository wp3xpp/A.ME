import { getRepo, isSafeAssetFilename, isSafeTag } from "../_shared.js";

function contentTypeFor(filename) {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".zip")) return "application/zip";
  if (lower.endsWith(".tar.gz") || lower.endsWith(".gz")) return "application/gzip";
  if (lower.endsWith(".dmg")) return "application/x-apple-diskimage";
  if (lower.endsWith(".json")) return "application/json; charset=utf-8";
  return "application/octet-stream";
}

export async function onRequestGet(context) {
  const { params, env, request } = context;
  const segments = Array.isArray(params.path) ? params.path : [];
  if (segments.length !== 2) {
    return new Response("Not Found", { status: 404 });
  }
  const [rawTag, rawFilename] = segments;
  const tag = decodeURIComponent(rawTag);
  const filename = decodeURIComponent(rawFilename);

  if (!isSafeTag(tag) || !isSafeAssetFilename(filename)) {
    return new Response("Invalid download path", { status: 400 });
  }

  const repo = getRepo(env);
  const upstreamUrl = `https://github.com/${repo}/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(filename)}`;

  const upstreamHeaders = {
    "User-Agent": "amesh-edge-updater/1.0",
  };
  const range = request.headers.get("range");
  if (range) upstreamHeaders.Range = range;

  const upstream = await fetch(upstreamUrl, {
    headers: upstreamHeaders,
    redirect: "follow",
    cf: {
      cacheEverything: true,
      cacheTtl: 86400,
    },
  });

  if (!upstream.ok && upstream.status !== 206) {
    return new Response(`Upstream artifact error (${upstream.status})`, {
      status: upstream.status === 404 ? 404 : 502,
    });
  }

  const headers = new Headers();
  headers.set("Content-Type", upstream.headers.get("content-type") || contentTypeFor(filename));
  const length = upstream.headers.get("content-length");
  if (length) headers.set("Content-Length", length);
  const contentRange = upstream.headers.get("content-range");
  if (contentRange) headers.set("Content-Range", contentRange);
  const acceptRanges = upstream.headers.get("accept-ranges");
  if (acceptRanges) headers.set("Accept-Ranges", acceptRanges);
  headers.set("Content-Disposition", `attachment; filename="${filename}"`);
  headers.set("Cache-Control", "public, max-age=86400, immutable");
  headers.set("Access-Control-Allow-Origin", "*");

  return new Response(upstream.body, {
    status: upstream.status,
    headers,
  });
}
