// Existing SimplyRETS search contract, with optional additional fields for seller analysis.
const BASE_URL = "https://api.simplyrets.com";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  try {
    const username = process.env.SIMPLYRETS_USERNAME?.trim();
    const password = process.env.SIMPLYRETS_PASSWORD?.trim();
    if (!username || !password) return res.status(500).json({ error: "Missing SimplyRETS credentials" });

    const city = String(req.query.city || "").trim();
    const zip = String(req.query.zip || "").trim();
    const status = String(req.query.status || "Active");
    const limit = Math.max(1, Math.min(Number(req.query.limit || req.query.top) || 12, 50));
    if (!["Active", "Pending", "Closed"].includes(status)) return res.status(400).json({ error: "Invalid listing status" });

    const params = new URLSearchParams();
    params.set("limit", String(limit));
    params.set("status", status);
    params.set("type", "Residential");
    params.set("include", "compliance");
    params.set("count", "true");
    if (city) params.set("cities", city);
    if (zip) params.set("postalCodes", zip);

    const auth = Buffer.from(`${username}:${password}`).toString("base64");
    const response = await fetch(`${BASE_URL}/properties?${params.toString()}`, {
      headers: { Authorization: `Basic ${auth}`, Accept: "application/json" },
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) return res.status(response.status).json({ error: "SimplyRETS request failed", status: response.status });
    const data = await response.json();
    if (!Array.isArray(data)) return res.status(502).json({ error: "Unexpected SimplyRETS response" });

    const listings = data.filter(item => item && item.internetEntireListingDisplay !== false && item.internetAddressDisplay !== false).map(item => ({
      listingKey: item.mlsId,
      listingId: item.listingId,
      status: item.mls?.status || status,
      address: item.address?.full || "",
      city: item.address?.city || "",
      state: item.address?.state || "",
      zip: item.address?.postalCode || "",
      price: item.sales?.closePrice || item.listPrice || null,
      listPrice: item.listPrice ?? null,
      closePrice: item.sales?.closePrice ?? null,
      closeDate: item.sales?.closeDate ?? null,
      beds: item.property?.bedrooms ?? null,
      baths: item.property?.bathsFull == null ? null : item.property.bathsFull + (item.property.bathsHalf || 0) * 0.5,
      sqft: item.property?.area ?? null,
      yearBuilt: item.property?.yearBuilt ?? null,
      daysOnMarket: item.mls?.daysOnMarket ?? null,
      latitude: item.geo?.lat ?? null,
      longitude: item.geo?.lng ?? null,
      photos: item.photos || [],
      listingCourtesy: item.office?.name || null,
      modificationTimestamp: item.modified || null,
      // Do not infer a specific subtype if the feed provides none.
      propertyType: item.property?.type ?? null,
      propertySubtype: item.property?.subType ?? null,
      propertySubtypeText: item.property?.subTypeText ?? null
    }));
    const total = response.headers.get("x-total-count");
    return res.status(200).json({
      success: true, source: "SimplyRETS", dataset: "NWMLS Demo", count: listings.length,
      totalCount: total === null ? null : Number(total),
      lastUpdate: response.headers.get("x-simplyrets-last-update"),
      listings
    });
  } catch (error) {
    return res.status(500).json({ error: "Unable to retrieve property data" });
  }
}
