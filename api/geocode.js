// Optional, explicit address lookup. The Census result is approximate (not a parcel/rooftop verification).
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ success: false, error: "POST required" });
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const address = typeof body?.address === "string" ? body.address.trim() : "";
    const zip = address.match(/\b(\d{5})(?:-\d{4})?\s*$/)?.[1];
    if (!zip || !/^\d+[a-z]?\s+\S/i.test(address) || address.length > 220) {
      return res.status(400).json({ success: false, error: "Enter a full Washington street address and ZIP code." });
    }
    const params = new URLSearchParams({ address, benchmark: "Public_AR_Current", format: "json" });
    const response = await fetch(`https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?${params}`, { signal: AbortSignal.timeout(9000) });
    if (!response.ok) return res.status(502).json({ success: false, error: "Location lookup is temporarily unavailable." });
    const data = await response.json();
    const matches = (Array.isArray(data?.result?.addressMatches) ? data.result.addressMatches : []).filter(m =>
      String(m?.addressComponents?.zip || "") === zip && String(m?.addressComponents?.state || "").toUpperCase() === "WA" &&
      Number.isFinite(m?.coordinates?.y) && Number.isFinite(m?.coordinates?.x) &&
      m.coordinates.y >= 45 && m.coordinates.y <= 50 && m.coordinates.x >= -125.5 && m.coordinates.x <= -116
    );
    if (matches.length !== 1) return res.status(200).json({ success: false, error: "No unique Washington address match. Include the complete street address, city, state and ZIP." });
    const match = matches[0];
    return res.status(200).json({ success: true, latitude: match.coordinates.y, longitude: match.coordinates.x,
      matchedAddress: match.matchedAddress || "", source: "U.S. Census Geocoder (approximate)" });
  } catch {
    return res.status(502).json({ success: false, error: "Location lookup is temporarily unavailable. You can still use ZIP and property-detail filters." });
  }
}
