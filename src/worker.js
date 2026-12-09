import { onRequestGet as getLatest } from "../functions/updates/latest.json.js";
import { onRequestGet as getLatestBeta } from "../functions/updates/latest-beta.json.js";
import { onRequestGet as getReleases } from "../functions/updates/releases.json.js";
import { onRequestGet as getDownload } from "../functions/updates/download/[[path]].js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    if (request.method === "GET" || request.method === "HEAD") {
      if (pathname === "/updates/latest.json") {
        return getLatest({ request, env, waitUntil: ctx.waitUntil.bind(ctx) });
      }
      if (pathname === "/updates/latest-beta.json") {
        return getLatestBeta({ request, env, waitUntil: ctx.waitUntil.bind(ctx) });
      }
      if (pathname === "/updates/releases.json") {
        return getReleases({ request, env, waitUntil: ctx.waitUntil.bind(ctx) });
      }
      if (pathname.startsWith("/updates/download/")) {
        const rest = pathname.slice("/updates/download/".length).split("/").filter(Boolean);
        return getDownload({ request, env, params: { path: rest }, waitUntil: ctx.waitUntil.bind(ctx) });
      }
      if (pathname === "/changelog") {
        const rewritten = new URL("/changelog.html", url.origin);
        return env.ASSETS.fetch(new Request(rewritten.href, request));
      }
      if (pathname === "/download") {
        return Response.redirect(`${url.origin}/#companion`, 302);
      }
    }

    return env.ASSETS.fetch(request);
  },
};
