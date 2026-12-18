import { requestTmdb } from "../server/tmdb.js";
const requests = new Map();
export default async function handler(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }
  const ip = String(
    req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown",
  ).split(",")[0];
  const now = Date.now();
  let record = requests.get(ip);
  if (!record || now - record.start > 60000) {
    if(requests.size>=1000)requests.delete(requests.keys().next().value);
    record = { start: now, count: 0 };
    requests.set(ip, record);
  }
  record.count++;
  if (requests.size > 1000)
    for (const [key, value] of requests) {
      if (now - value.start > 60000) requests.delete(key);
    }
  if (record.count > 90)
    return res
      .status(429)
      .json({ error: "Please wait a moment before trying again." });
  const { resource, ...params } = req.query || {};
  if (typeof resource !== "string" || resource.length > 500)
    return res.status(400).json({ error: "Invalid request." });
  const result = await requestTmdb(resource, params);
  res.setHeader(
    "Cache-Control",
    result.status === 200
      ? "public, s-maxage=300, stale-while-revalidate=600"
      : "no-store",
  );
  return res.status(result.status).json(result.body);
}
