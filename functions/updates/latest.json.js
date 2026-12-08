import { serveManifest } from "./_shared.js";

export async function onRequestGet(context) {
  return serveManifest(context, "stable");
}
