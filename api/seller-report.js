// Optional lead delivery. This endpoint sends ONLY an explicitly requested contact follow-up,
// never the MLS listing data or personal financial figures from the printable report.
function destination() {
  try {
    const url = new URL(process.env.SELLER_LEAD_WEBHOOK_URL?.trim() || "");
    return url.protocol === "https:" && url.hostname === "formspree.io" && /^\/f\/[a-zA-Z0-9]+\/?$/.test(url.pathname) && !url.username && !url.password && !url.search && !url.hash && !url.port ? url : null;
  } catch { return null; }
}
const clean = (value, max) => typeof value === "string" ? value.trim().slice(0, max) : "";
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const url = destination();
  if (req.method === "GET") return res.status(200).json({ configured: Boolean(url) });
  if (req.method !== "POST") return res.status(405).json({ success: false, error: "POST required" });
  if (!url) return res.status(503).json({ success: false, error: "Seller contact delivery is not connected." });
  try {
    const data = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    if (!data || data.consent !== true || clean(data.website, 200)) return res.status(400).json({ success: false, error: "Request could not be submitted." });
    const name = clean(data.name, 120), email = clean(data.email, 180), phone = clean(data.phone, 60),
      timeline = clean(data.timeline, 80), address = clean(data.propertyAddress, 220);
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !address) {
      return res.status(400).json({ success: false, error: "Name, email and property address are required." });
    }
    const response = await fetch(url, {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(10000),
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, phone, timeline, propertyAddress: address, source: "Seller Insight",
        message: `Seller requested a personal market review for ${address}. Timeline: ${timeline || "Not provided"}. Consent to follow-up provided.` })
    });
    if (!response.ok) return res.status(502).json({ success: false, error: "Seller contact request could not be delivered. Please try again later." });
    return res.status(200).json({ success: true, message: "Your request was sent to the seller advisor." });
  } catch {
    return res.status(502).json({ success: false, error: "Seller contact request could not be delivered. Please try again later." });
  }
}
