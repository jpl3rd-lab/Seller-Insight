
// Exclude the entered property only on an exact normalized street match,
// optionally accompanied by its known city/state and ZIP. Preserve unit numbers.
const isSubjectListing = (listing, subject) => {
  if (!subject || listingText(String(listing.zip ?? "")).slice(0, 5) !== subject.zip) return false;
  const street = comparableAddressKey(listing.address);
  if (!street) return false;
  const entered = comparableAddressKey(listingText(subject.address).replace(/\b\d{5}(?:-\d{4})?\s*$/, ""));
  if (!entered) return false; // A ZIP-only search does not identify a subject home.
  const city = comparableAddressKey(listing.city);
  const state = comparableAddressKey(listing.state);
  const possible = [street, [street, city].filter(Boolean).join(" "),
    [street, state].filter(Boolean).join(" "), [street, city, state].filter(Boolean).join(" ")];
  return possible.includes(entered);
};

const getListingPhoto = (photos) => {
  if (!Array.isArray(photos)) return null;
  return photos.find(photo => {
    if (typeof photo !== "string") return false;
    try { return new URL(photo).protocol === "https:"; } catch { return false; }
  }) || null;
};

const normalizeSellerListing = (item, closed) => {
  const price = listingNumber(closed ? item.closePrice : item.listPrice);
  const listPrice = listingNumber(item.listPrice);
  const beds = listingNumber(item.beds, true);
  const baths = listingNumber(item.baths, true);
  const sqft = listingNumber(item.sqft);
  const daysOnMarket = listingNumber(item.daysOnMarket, true);
  const difference = closed && price !== null && listPrice !== null
    ? Math.round(((price - listPrice) / listPrice) * 1000) / 10 : null;
  const delta = difference === null ? "Unavailable" :
    difference === 0 ? "At list price" :
    `${Math.abs(difference).toFixed(1)}% ${difference > 0 ? "above" : "below"} list`;
  const address = listingText(item.address) || "Address unavailable";
  const location = [listingText(item.city), [listingText(item.state), String(item.zip ?? "").trim()].filter(Boolean).join(" ")].filter(Boolean).join(", ");
  return {
    id: String(item.listingKey ?? item.listingId ?? `${address}-${location}-${price}`),
    listingId: item.listingId == null ? "" : String(item.listingId),
    address, location, price, listPrice, beds, baths, sqft, daysOnMarket,
    daysActive: daysOnMarket,
    closeDate: listingText(item.closeDate),
    updatedDate: listingText(item.modificationTimestamp),
    pricePerSqft: price !== null && sqft !== null ? price / sqft : null,
    difference, delta,
    detail: [beds !== null ? `${beds} bed` : null, baths !== null ? `${baths} bath` : null,
      sqft !== null ? `${sqft.toLocaleString("en-US")} sqft` : null].filter(Boolean).join(" • ") || "Details unavailable",
    photo: getListingPhoto(item.photos),
    courtesy: listingText(item.listingCourtesy),
    insight: "Active demo listing in the requested ZIP code.",
  };
};

const prepareSellerListings = (records, subject, closed) => {
  const others = records.filter(item => !isSubjectListing(item, subject));
  return {
    excluded: records.length - others.length,
