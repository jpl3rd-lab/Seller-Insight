import React, { useMemo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Calculator,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Menu,
  X,
  ShieldCheck,
  DollarSign,
  ClipboardList,
  Star,
  TrendingUp,
  Search,
  MapPin,
  Sparkles,
  Loader2,
  LockKeyhole,
} from "lucide-react";

const TITLE_ESCROW_FEE = 2500;

const BROKERAGE_NAME = "eXp Realty";
const ADVISOR_NAME = "Joe Leslie";
const ADVISOR_TITLE = "Managing Broker";
const DMCA_EMAIL = "copyright@seller-insight.com";
const MLS_DATA_TIMESTAMP = "[MLS GRID timestamp]";

const IDX_DISCLOSURE = `Listings courtesy of Northwest MLS as distributed by MLS GRID. Based on information submitted to the MLS GRID as of ${MLS_DATA_TIMESTAMP}. All data is obtained from various sources and may not have been verified by broker or MLS GRID. Supplied Open House Information is subject to change without notice. All information should be independently reviewed and verified for accuracy. Properties may or may not be listed by the office/agent presenting the information.`;

const HEADSHOT_SRC = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAsICAoIBwsKCQoNDAsNERwSEQ8PESIZGhQcKSQrKigkJyctMkA3LTA9MCcnOEw5PUNFSElIKzZPVU5GVEBHSEX/2wBDAQwNDREPESESEiFFLicuRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUX/wAARCABgAGADASIAAhEBAxEB/8QAHAAAAwADAQEBAAAAAAAAAAAABAUGAgMHAQAI/8QANhAAAgEDAwMCBAMHBAMAAAAAAQIDAAQRBRIhBjFBE1EiMmFxFIGRByNCcqGx0RUWM0NSweH/xAAaAQADAQEBAQAAAAAAAAAAAAACAwQFAAYB/8QAKBEAAgICAgEDAgcAAAAAAAAAAQIAEQMhBBIxEyJBUfEUFTJSYXGB/9oADAMBAAIRAxEAPwBjadANqVvFJfStbBeBGoycfWveoLTT+kLFRpqh7uX4djnJP1q8urZ7i3MQdomYj40PI5qd6m6XsW02a8IZJ4UL+ruyTj3zXnayH9YJA8/b7wXQATm+nXNxFeR3TYDRtuOaZa91Xc63cRWxIjiTn4R59zU7JiaQ7ZTk96OsLB75jHGMDsz1oLgDt2MWi99Q/T9ci0W7M0C/iWC4+MED70dN+0LVpmwgjg/kTP8AfNZ23S8KR4UZb3JoodLg/IoxjGaevFxXdXKlxFRqLh1bqkjCWe6yV7HAXH5U/wBM66wVW9jV1/8ANO/6UK3RpkUZIBFYzdIgRbVOGHZqN+JibZUTuhHiXdlq8V7EJbZ1kjPt3H3rZeJDeQkFiki8qw7g/wDuucaHqd30xqbW1zGHRxnb4cfT610e1ntbuCO4jcGKQZUnj8qys+HlYvYHDKf3fH+zvadMJlHMdqg8MByRQ0mnwvq0eoqg9YLsbA+YUa5jK/u+ft2rVK62q+pIw21AfVT2FuwFbHiEQp3CyQQGz2NJ+qra61HRJrSx275sK7E9l84pmEZsleBS14tTV2WO5iYZJAeLt+laGXlP12tdvn61FsoqcgvtKaw1BrBcGVcB8e58VV6ZYraQLEg58t7ml8ySv1dfNdbTIJedo47AcVSwR45x3rQU1jUGN46AC4VaQ5wcUxhiwaDt8jimKqQuRVeM6jmm4qNvatbxqE8ZrJTnHtX0gHHmm9ouT2v6QmoWodBiaE71Yf1pTpt4xlFkxOFbIXPAPY1WMwUvnsRUbfPDHq8kgYopTJK+/AqTlgPhaT51BG5dfjre3thukHwj9aFW6ki9Se+hZIl+QHk/pUvp3U+nadBsk33EpPy92ry/69W4b0VtSqNxlm/vXmfwztRMHuKl+lytun75gq+5olJkk+VgaC9Hfj1QpI7jxW6NFVsrxVHC5XJSsZA6jW/NRzKDuc91e3EXW92pPEjq+fuo/wAUfNeR27ru8+KF1aGV9Z/FSSMXSYxsG8gdiPpzWd7ZyXEIaIgMRjd7Vr32axGqCoqYXHVFtavtkU/lTbTNaGoELAvBGSfapKfRC5QyyyMR3RRgH/FNtBsjpsi4ZsHuD2qjdAiEpPgxtq+uro2PXUnIyPrSy264W45Nu6KPJ7Ub1LpQ1eOIkNvjXIANT9p0+plbdFcRv2yJOKZTAwWuVNrqkeok7V2tjkGlOlW0f+6pInwUUPgMOMEf/aYaXoaaau8SN24BrXDAkmqXMVvP6d0zK7ED4tnGQD44pHIXtjZX1YMDr21JC7a10zq65eFFlgDEBR2GRzj86UapKlxeSNEu0Mc49qvtT0TSodPl3x+nqLPle+SSfH0pXL0xcJprloAG77sisXHyMK0b3VeZCwCmVJ6m06G4tnikaX1Fw/PYeO/mnLatYvG7wXUJKruI3DgfWuNMLi0uWtrtTG6+D7UHfsc5VztPBAPeqceGsZVT5n0ZG7VLS3vT1A0F+/8ACzq20cKwPGfuMU8tDuG2obo7Ufw981sH2JP8J3dgfBq0AeGQhWBKnBIPBqkOFIA+JoYsgcBT5EOmFtAm6VlH3oZZoDcKWdEA5AJ5P5UHKc3PqTMvDbY1Y+fehZoGlkMgMZftu4zVfYtsRti9Sjm1SweVY0uIxKy5CsQC32rRHeQ+vtkBV+/xeaS2lgkDrLK8JccguVyK33d3FNNHblhN6g/6znb9c+KcWNWYF1H73KSR4XxXthpkb6gl6AFZVKtg/N96S2McsSKJnJYZBz554NVumwhbINklpOefFJYlr1BZuviINU0mbUtfh9RiltEmQR5OabXluxtJFRd7FeB70TqcEstqFt3EcwIKsRkVus0mFsv4rYZT329q87+Xepm9I/G7/vcmBq/5k1e9OWWttcpM2LyM7dw7gd14qPl6Hv5bK4njKbrZmHpnu+3vivNQ6+EfUz6jp8beiYhGVcY3/WtuiftLCWuorqEJMssjPFs7cjtVuPE+MUIshbuD9GXGjKZ11XasrkBC39vvVQ1m+nMFdXET5MZc5JFc0tAkkqMj7ZwwbPsc10NeoL3XlS1/BITApeSZWPGB7eM0wIquXJnYnCvub5UjnQLIitzj4hmgLjR7WAl1LhPbceKIWYbCDwRRETo67XxjyDV2M2NS1XasrkBC39vvVQ1m+nMFdXET5MZc5JFc0tAkkqMj7ZwwbPsc10NeoL3XlS1/BITApeSZWPGB7eM0wIquXJnYnCvub5UjnQLIitzj4hmgLjR7WAl1LhPbceKIWYbCDwRRETo67XxjyDV2M2NS1X6mLLW302WXYLVpCfL5P96cPaw2qoLeJIwDn4R2oiE2duG2KqkeR5oXUb+JI9zMCfYVRutz5kyXMGlYzhRyWPAppe9V6b09aency7pVHESfMTSbSSZblZ5FbYpyFAyTROvW+g9R9Kz6is8ZSNC0c44ZGH8JHfOeMGs7OMwyIyaXdxWQ6qbIv2h6Rc6abgOy3HYWxHxk+AP81UWt4s0UfqlY5igZoy3I9/yr89aa6w3lvM4yqSKzfYHmr/re9t7ya0ltJQcIQSp96AZGxZPrcmOSpz6VFbisbe2MkqxxqWdjgKPNLRqDgHcOTRWm309vciaM/EvaqmUganFTL3RegL2cie4mW3BHy9zV7otnYaRYtarOjMP+RiRlieK4+3UWuX0mDdvGnbanAp90cG1Dqq0i3NIturzysTnJAwP6mpMWHK+QdzBsLseZReh6gIFLL43MAwpOKeDBllUd0dlI+xoa9hLgfDkmrOhQ1NEqGFiTguLyUhVck/SmFrYyOwedix+vimNvZKgHFM7O1DEMw+Adgf4j/inIjMagt0xr2abtMtPRKu3B8D2rkWoTbbvUbe2kZbSadjsU/CcMcGuodU6p/pWhXEqtiaQelH/MeP6DJrkPYVb0Xr1Imd2LsWMxXfCmDyPBrYlxKMrk48ZrXJJtQnvitiSxyJjsagy8dgbXYhGf/9k=";
const EXP_LOGO_SRC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD0AAAAgCAYAAAChKnCsAAAHpUlEQVR42s2Za4xdVRXHf+vc25mWmbZUKo9YodAExwjakVg0qVVSQTSYKsSkJX4wWIoQBQyBQIioBA2RmDRYo9UaCY1Sa7WAVhMIKmhELbaABStKJWDtgxYGq21n7j3n7wfXJms259yZVjHuZOecsx9rr7XXY//XPsb/QZFkgAH9wG+ANwGV1z7gJ8ASoDSz6ihpfwh4G/BkMZlJsb5KcrdcmNuBM1MbMAXYC3zczDqT5TO2mZmAacBsoAvMbPfYnRYgMyuzvpa/Vk4w73vFxphZtwezbTPrSroEWO6MtYASaAMfMbNnJfUDpaTC166cz8LXqOVTkoCDwJ/dcvbW7VYrayskTfda5H1HYGJ17YmxN0s6JKkrqZLU0b/LZ3vQLGr4nCFpsGmspAGiVoIpIOkk4ELgXGAIONbHvgA8DvwA2GBmpTNemZkkLQfmupaSFvaZ2UpJRfTHoKWpwGbgja4JuabvN7PzJE0DrgQGg/bvM7OHJPUBH3Z/PQOY5TT2AVudx3szi7JxmpDUlnSTpH2auPxW0rDPm+LP8xvGXpvoR7P251of05FUuqb/JukE75/hVhDLVZLmSNoyCT5/Iekt41wzqH6WpJ+GwaMNREaD+b0kaUEm+OXed0jSmNdS0sK0cBD4siBwFZ7nBHcbkPSs9x3y5y2SHvW5h7123D3G/D19S9IBSYtfFtyZ6PMdSUKV/v6YpK9KulXSGkl/8PbKicsZmuU+lQRf533dQOsZSXPDJg/7Wrkf35ht4oBrPq2bBFWYU1e62ZiXJJ0WzftzmcCVpE/kAcjN/xrvL4PgX0iMhsD3lPfFccuCyf4x9CcGN4V1rIfQUagH3WLeLWmxpKslbQ20o+D3JEFOcfWXofPzYfG+UJNZrvRxY87IHknTM199q29icpO1Qcu5JVSSnpM02zetmEDoJPCnmk4FSbdlY0uvC5B0c7Ybe/1M7HUEzQkCJ6Ln1/jsCu97QtIMb/tkjR+Xkt6ZHWNNQncz62p7baW1w+beFQRP81YiaXPmoz9zoeZKOrmhni5pd3CJStJNmaYT86slLfL3s32d3I+vq4nudUInxnd7e6sOK6R2Sae6/1fB1Lcg6cXMdDouyOEJapVZyB1NjPv7sZKervHje/N5PYROilmXoUN6AJJfZxu2v/BDPwKVttcpE9TSIWN6Tk/rZYv3+esa4DQfm4DJTmCZM1hOBtz58y8hkWgqCYc/k80dLBzB5KWYRE2b0+/P1zQkEmMecC5ygduBiZnA2Y7UiiNIUPonM8gR5tSsuWwDzwOv851uAY8Cd/ouNqVxKSGpAuTckRKRZHoO+94B3BboV0FDg8BdkuYDu3Oo2qAMgLMc9qoH1peb/5mZJe9D0g+zQLblv5Afp2NnloOSeGbWAYgHHH3F87nOp8tw7p8RQUydS0m6IIvelaRNSFqWEZSkJWHBfj+j+yVNCwHiakkn+/vUGFRCBL8nLFoFBPeCf8cIfks2d6Ij62FPRtImt2I0l3SipB0hcifZluPCbMuw7y5JZzVocZqkrzmBpwOmLjKmr8vO44SLhyRdVHNWS9L7w5EzGXDyq4T9Mx7PzRBfqjslzUyDFgcmEsGDjrzOkzRf0kLPbp7Ijo+OpKsys1oUEF4U6orA2OpM8ErS85LmZOf8RDA0af1OSd8OEDS6VEKFK/JE/toweGyCdK2Tgf1L0gWEpOMcUlYZtP1OQFAtt7CtNYjpweTfDT4tSX/P0tG8VJn/S9KGPL1shVTvH1kamVLJsZAuprJf0gczs/5xjR9vlzSYMHVwhdMd9+fa+2KwiDpwslbSDZmSDnkdrdmM7/omF+OSqCD4GyR90wVqKvslfUPSqZlZ3xiYSKhrJFw21AW7pSEHjpq5MGRkudDrve9ij0dNZbvf5oxDeXnq2EoXbJKOB97u1zAn+Ng9wDbgYTPbWzNnKJzbif4/zeyv8ToqHm1+wTcvAy0AXTPb4XdeTwEnAR1Hg98DlvrcNrAQWOB4wxzpPQL80sxGXxY2Wz8yMmWiLCv4ZlFzS9oLBxcxK+p1aTiBea/PIG6v+a/gq10D3Tq5cOHKt2q61vVLwiJ8V1Gboa2qgYrjroPzeT1KGS4YrQanV/nV8Dihg6l91E3FgK+Y2baw4zcAJzrjnzazPQmcAIvNbFOgMwQsNLM14SbyAuC9bqYjZnZzOtOBjWb2J0nXA3eb2fYjwNflkSDGIsPTAFcALwK/B74v6Rhvnw2sAO4D7gdGg+ksAn4k6bhAbwi4LGQ8BbDLE5MlwJMBQpbAakmXAhcDO3u5y39a6jKbEWC/JxCHQ3sXOAAMA8eY2UjoWwo8BFwaTHIUGAnuYWb2O2A9sNnMNqSkwMy+5BvyZeB9Znbg1fx3Vid0B3gXcDdwuZkdDJbQ9d8jzwU/HgbeA2wErnRTT/+ixsysm+KEa3smkLC6QjBbBzxgZknL1f9C6BRQjgeuB24FlofomhhuAfMkvdbbP+N/E07xI+2aQHPYMfgH/L9Y5XFkIAYY98sBYLAhmlvD86hKu0boVf7D63bgY76A/FfJKmC+f290zf0cWOWBah5wjtN5HPgW8HpgVzD7R5x+fsvyGPD1hjy5E2pytaMu/wJQvTyj/j8vbQAAAABJRU5ErkJggg==";

// WA DOR graduated residential state REET thresholds. Select the schedule for the expected closing date.
// Source: https://dor.wa.gov/taxes-rates/other-taxes/real-estate-excise-tax
const REET_THRESHOLDS = {2026:[525000,1525000,3025000],2027:[551000,1551000,3051000]};
const defaultReetYear = () => new Date().getFullYear()>=2027?2027:2026;
const getReetTiers = (year) => {
  const [t1,t2,t3]=REET_THRESHOLDS[year]||REET_THRESHOLDS[2026];
  const dollars=n=>"$"+n.toLocaleString("en-US");
  return [
    {shortLabel:`Up to ${dollars(t1)}`,floor:0,ceiling:t1,rate:.011},
    {shortLabel:`${dollars(t1)} – ${dollars(t2)}`,floor:t1,ceiling:t2,rate:.0128},
    {shortLabel:`${dollars(t2)} – ${dollars(t3)}`,floor:t2,ceiling:t3,rate:.0275},
    {shortLabel:`Over ${dollars(t3)}`,floor:t3,ceiling:Infinity,rate:.03}
  ];
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const parseNumber = (value) => {
  const numeric = Number(String(value ?? "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(numeric) ? numeric : 0;
};

// Data normalization helpers. These keep the UI demo-data friendly today and
// make it easier to swap in SimplyRETS / NWMLS IDX responses later without
// rebuilding the visible sections.
const normalizeListingFromIdx = (listing = {}) => ({
  id: listing.mlsId || listing.listingId || listing.id || `${listing.address || "listing"}-${listing.listPrice || listing.closePrice || "price"}`,
  address:
    listing.address?.full ||
    listing.address?.street ||
    listing.address ||
    listing.unparsedAddress ||
    "Address unavailable",
  city: listing.address?.city || listing.city || "",
  zip: listing.address?.postalCode || listing.zip || "",
  price: Number(listing.closePrice || listing.soldPrice || listing.listPrice || listing.price || 0),
  beds: listing.property?.bedrooms || listing.beds || listing.bedrooms || null,
  baths: listing.property?.bathsFull || listing.baths || listing.bathrooms || null,
  sqft: listing.property?.area || listing.sqft || listing.livingArea || null,
  status: listing.standardStatus || listing.status || "",
  daysOnMarket: listing.daysOnMarket || listing.dom || listing.daysActive || null,
  listDate: listing.listDate || listing.listingDate || null,
  closeDate: listing.closeDate || listing.soldDate || null,
  listPrice: Number(listing.listPrice || 0),
  mediaUrl: listing.photos?.[0] || listing.media?.[0]?.url || listing.photo || null,
  courtesyOf: listing.listOfficeName || listing.officeName || listing.courtesyOf || "",
  mlsDisclaimer: listing.disclaimer || IDX_DISCLOSURE,
});


// Only represent records and fields returned by the existing SimplyRETS endpoint.
// ZIP matches are not a valuation or a verified comparable-property search.
const listingText = (value) => typeof value === "string" ? value.trim() : "";
const listingNumber = (value, allowZero = false) => {
  if ((typeof value !== "number" && typeof value !== "string") || String(value).trim() === "") return null;
  const number = Number(value);
  return Number.isFinite(number) && (allowZero ? number >= 0 : number > 0) ? number : null;
};
const listingDateMillis = (value) => {
  if (!listingText(value)) return null;
  const result = Date.parse(value);
  return Number.isFinite(result) ? result : null;
};
const listingDateLabel = (value) => {
  const millis = listingDateMillis(value);
  return millis === null ? "Unavailable" : new Intl.DateTimeFormat("en-US", {
    month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
  }).format(millis);
};

const addressWords = {
  street: "st", avenue: "ave", road: "rd", drive: "dr", boulevard: "blvd",
  court: "ct", place: "pl", lane: "ln", circle: "cir", terrace: "ter",
  way: "way", highway: "hwy", parkway: "pkwy", trail: "trl",
  north: "n", south: "s", east: "e", west: "w",
  northeast: "ne", northwest: "nw", southeast: "se", southwest: "sw",
  washington: "wa", apartment: "unit", apt: "unit", suite: "unit", ste: "unit",
};
const comparableAddressKey = (value) => listingText(value).toLowerCase()
  .replace(/\./g, "").replace(/,/g, " ").replace(/#/g, " unit ")
  .trim().split(/\s+/).map(word => Object.hasOwn(addressWords, word) ? addressWords[word] : word).join(" ");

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
    homeType: readHomeType(item), coordinates: validCoordinates(item.latitude,item.longitude),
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
    missingPrice: others.filter(item => listingNumber(closed ? item.closePrice : item.listPrice) === null).length,
    listings: others.map(item => normalizeSellerListing(item, closed)).filter(item => item.price !== null),
  };
};

// Market analysis uses only the returned records; no hidden assumptions or invented data.
const HOME_TYPES = [
  ["single", "Single-family house"], ["condo", "Condominium"], ["town", "Townhouse"], ["manufactured", "Manufactured home"]
];
const homeTypeLabel = (value) => HOME_TYPES.find(([key]) => key === value)?.[1] || "Unknown / not provided";
const readHomeType = (item) => {
  const raw = [item.propertySubtype, item.propertySubtypeText, item.propertyType].filter(v => typeof v === "string").join(" ").toLowerCase().replace(/[^a-z]/g, "");
  if (/manufactured|mobilehome/.test(raw)) return "manufactured";
  if (/townhouse|townhome/.test(raw)) return "town";
  if (/condominium|condo/.test(raw)) return "condo";
  if (/singlefamily|detached/.test(raw) && !/semidetached/.test(raw)) return "single";
  return "";
};
const cleanCoordinate = (value, min, max) => {
  if ((typeof value !== "number" && typeof value !== "string") || String(value).trim() === "") return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
};
const validCoordinates = (lat, lon) => {
  const latitude = cleanCoordinate(lat, 45, 50), longitude = cleanCoordinate(lon, -125.5, -116);
  return latitude === null || longitude === null ? null : { latitude, longitude };
};
const distanceMiles = (from, to) => {
  if (!from || !to) return null;
  const rad = n => n * Math.PI / 180;
  const dLat = rad(to.latitude - from.latitude), dLon = rad(to.longitude - from.longitude);
  const a = Math.sin(dLat/2)**2 + Math.cos(rad(from.latitude))*Math.cos(rad(to.latitude))*Math.sin(dLon/2)**2;
  return 3958.76 * 2 * Math.asin(Math.sqrt(Math.min(1,Math.max(0,a))));
};
const EMPTY_PROFILE = {beds:"", baths:"", sqft:"", homeType:"", coordinates:null, locationSource:"", matchedAddress:"", matchedRecord:false};
const DEFAULT_FILTERS = {beds:"", baths:"", size:"", radius:"", days:"", sameType:false};
const subjectAddressProvided = address => /^\d+[a-z]?\s+\S/i.test(listingText(address));
const profileFromRecord = (record) => {
  if (!record) return {...EMPTY_PROFILE};
  const coords = validCoordinates(record.latitude,record.longitude);
  const textNumber = (value, zero) => { const n=listingNumber(value,zero); return n===null?"":String(n); };
  return {beds:textNumber(record.beds,true), baths:textNumber(record.baths,true), sqft:textNumber(record.sqft,false), homeType:readHomeType(record),
    coordinates:coords, locationSource:coords?"Matched NWMLS demo record":"", matchedAddress:"",matchedRecord:true};
};
const boundedProfileNumber=(value,min,max)=>{const n=listingNumber(value,min===0);return n!==null&&n>=min&&n<=max?n:null;};
const subjectNumbers = profile => ({
  beds:boundedProfileNumber(profile.beds,0,30), baths:boundedProfileNumber(profile.baths,0,30), sqft:boundedProfileNumber(profile.sqft,1,100000), homeType:profile.homeType, coordinates:profile.coordinates
});
const addDistances = (listings, coordinates) => listings.map(item => ({...item, distance:distanceMiles(coordinates,item.coordinates)}));
const filterApplies = (filters, profile) => {
  const p=subjectNumbers(profile);
  return {
    beds:p.beds!==null?filters.beds:"", baths:p.baths!==null?filters.baths:"", size:p.sqft!==null?filters.size:"",
    radius:p.coordinates?filters.radius:"", days:filters.days, sameType:!!(p.homeType && filters.sameType)
  };
};
const filterLabels = (filters, profile) => {
  const f=filterApplies(filters,profile);
  return [
    f.beds!==""?`Beds ±${f.beds}`:null, f.baths!==""?`Baths ±${f.baths}`:null,
    f.size!==""?`Size ±${f.size}%`:null, f.radius!==""?`Within ${f.radius} mi`:null,
    f.days!==""?`Closed within ${f.days} days`:null, f.sameType?homeTypeLabel(profile.homeType):null
  ].filter(Boolean);
};
const withinDays = (item, days, now) => {
  const timestamp=listingDateMillis(item.closeDate);
  return timestamp!==null && timestamp<=now && timestamp>=now-Number(days)*86400000;
};
function filterSellerListings(listings, profile, filters, closed, now=Date.now()) {
  const p=subjectNumbers(profile), f=filterApplies(filters,profile);
  return listings.filter(item => {
    if(f.beds!==""&&(item.beds===null||Math.abs(item.beds-p.beds)>Number(f.beds)))return false;
    if(f.baths!==""&&(item.baths===null||Math.abs(item.baths-p.baths)>Number(f.baths)))return false;
    if(f.size!==""&&(item.sqft===null||Math.abs(item.sqft-p.sqft)/p.sqft>Number(f.size)/100))return false;
    if(f.radius!==""&&(item.distance===null||item.distance>Number(f.radius)))return false;
    if(f.sameType&&item.homeType!==p.homeType)return false;
    if(closed&&f.days!==""&&!withinDays(item,f.days,now))return false;
    return true;
  }).sort((a,b)=>{
    if(f.radius!=="") return (a.distance??Infinity)-(b.distance??Infinity) || (listingDateMillis(b.closeDate)??0)-(listingDateMillis(a.closeDate)??0);
    if(closed) return (listingDateMillis(b.closeDate)??0)-(listingDateMillis(a.closeDate)??0);
    return 0;
  });
}
const uniqueProperties = listings => {
  const seen=new Set();
  return listings.filter(item=>{
    const key=comparableAddressKey(`${item.address} ${item.location}`);
    if(!key||item.address==="Address unavailable"||seen.has(key))return false;
    seen.add(key); return true;
  });
};
const median = arr => {
  if(!arr.length)return null;
  const sorted=[...arr].sort((a,b)=>a-b), m=Math.floor(sorted.length/2);
  return sorted.length%2?sorted[m]:(sorted[m-1]+sorted[m])/2;
};
const average = arr => arr.length?arr.reduce((a,b)=>a+b,0)/arr.length:null;
const sampleMetric = (values, reducer) => ({value:reducer(values), count:values.length});
function buildMarketSample(closed,active,errors) {
  const c=uniqueProperties(closed), a=uniqueProperties(active);
  return {
    soldCount: errors.closedError?null:c.length, activeCount: errors.activeError?null:a.length,
    medianSold:sampleMetric(c.map(v=>v.price),median),
    medianAsk:sampleMetric(a.map(v=>v.price),median),
    medianDom:sampleMetric(c.map(v=>v.daysOnMarket).filter(v=>v!==null),median),
    avgDom:sampleMetric(c.map(v=>v.daysOnMarket).filter(v=>v!==null),average),
    saleToList:sampleMetric(c.filter(v=>v.listPrice!==null).map(v=>v.price/v.listPrice*100),average),
    medianPpsf:sampleMetric(c.map(v=>v.pricePerSqft).filter(v=>v!==null),median),
    recent180:c.filter(v=>withinDays(v,180,Date.now())).length
  };
}
// A deliberately conservative illustrative estimate: at least 3 distinct, recent same-type
// sales in this ZIP, within 2 miles, +/-25% size, +/-1 bedroom and bathroom.
function buildIllustrativeValue(listings,profile,selectedHome,feedFailed,now=Date.now()) {
  const p=subjectNumbers(profile);
  if(feedFailed) return {ready:false,count:0,reason:"Closed-sale feed is unavailable.", comps:[]};
  if(!subjectAddressProvided(selectedHome?.address))return {ready:false,count:0,reason:"Enter a full property address, not just a ZIP code.",comps:[]};
  if(p.beds===null||p.baths===null||p.sqft===null||!p.homeType)return {ready:false,count:0,reason:"Provide bedrooms, bathrooms, square footage and home type.",comps:[]};
  if(!p.coordinates)return {ready:false,count:0,reason:"Confirm an approximate property location to compare distance.",comps:[]};
  const qualified=uniqueProperties(listings.filter(item=>item.homeType===p.homeType && item.beds!==null &&
    Math.abs(item.beds-p.beds)<=1 && item.baths!==null && Math.abs(item.baths-p.baths)<=1 &&
    item.sqft!==null && Math.abs(item.sqft-p.sqft)/p.sqft<=0.25 &&
    item.distance!==null && item.distance<=2 && item.pricePerSqft!==null && withinDays(item,180,now)));
  const score=item=>item.distance/2+Math.abs(item.sqft-p.sqft)/p.sqft+Math.abs(item.beds-p.beds)*.15;
  const comps=[...qualified].sort((a,b)=>score(a)-score(b)).slice(0,5);
  if(comps.length<3)return {ready:false,count:comps.length,reason:`Only ${comps.length} eligible distinct sale${comps.length===1?"":"s"} in this demo sample; at least 3 are required.`,comps};
  const implied=comps.map(item=>item.pricePerSqft*p.sqft);
  const low=Math.floor(Math.min(...implied)/5000)*5000, high=Math.ceil(Math.max(...implied)/5000)*5000;
  if(!Number.isFinite(low)||!Number.isFinite(high)||low<=0||high<low)return {ready:false,count:comps.length,reason:"Sale data cannot support a usable range.",comps};
  const midpoint=Math.round(median(implied)/5000)*5000;
  return {ready:true,count:comps.length,eligibleCount:qualified.length,low,high,midpoint,comps,
    reason:"Demo illustration from size-adjusted sold prices; condition and other features are not adjusted."};
}
const metricCurrency = v => v===null?"Unavailable":formatCurrency(v);
const metricNumber = v => v===null?"Unavailable":String(Number(v.toFixed(1)));
const metricPercent = v => v===null?"Unavailable":`${v.toFixed(1)}%`;
const valueRangeText = estimate => estimate.ready?`${formatCurrency(estimate.low)} – ${formatCurrency(estimate.high)}`:"Unavailable";


const buildSimplyRetsMapping = () => ({
  subjectProperty: "property/address, property/beds, property/baths, property/area, listPrice/closePrice",
  closedComps: "closed listings filtered by radius, property type, beds/baths, close date, and price band",
  activeCompetition: "active listings filtered by radius, property type, beds/baths, price band, and days on market",
  marketStats: "derived from closed + active listings: sold count, active count, average DOM, sale-to-list ratio, median price",
  complianceFields: [
    "mlsId",
    "standardStatus",
    "listOfficeName",
    "listAgentName",
    "lastUpdated",
    "dataSource",
    "IDX disclosure",
  ],
});

function getWashingtonREETBreakdown(salePrice,year=defaultReetYear()) {
  const price=Math.max(0,Number(salePrice)||0);
  return getReetTiers(year).map(tier=>{
    const portion=Math.max(0,Math.min(price,tier.ceiling)-tier.floor);
    return {...tier,portion,tax:portion*tier.rate,active:portion>0};
  });
}
function calculateWashingtonREET(salePrice,year=defaultReetYear()) {
  return getWashingtonREETBreakdown(salePrice,year).reduce((sum,row)=>sum+row.tax,0);
}
const REET_TEST_CASES=[
  {year:2026,salePrice:525000,expected:5775},{year:2026,salePrice:750000,expected:8655},
  {year:2026,salePrice:1525000,expected:18575},{year:2026,salePrice:3025000,expected:59825},
  {year:2026,salePrice:3500000,expected:74075},{year:2027,salePrice:551000,expected:6061},
  {year:2027,salePrice:750000,expected:8608.2},{year:2027,salePrice:1551000,expected:18861},
  {year:2027,salePrice:3051000,expected:60111},{year:2027,salePrice:3500000,expected:73581}
];

const addressSuggestions = [
  {
    address: "12010 59th Ave S, Seattle, WA 98178",
    city: "Seattle",
    zip: "98178",
    value: 745000,
    mortgage: 410000,
    beds: 3,
    baths: 2,
    sqft: 1810,
  },
  {
    address: "7420 SE 27th St, Mercer Island, WA 98040",
    city: "Mercer Island",
    zip: "98040",
    value: 1245000,
    mortgage: 400000,
    beds: 2,
    baths: 2,
    sqft: 1420,
  },
  {
    address: "15814 NE 85th St, Redmond, WA 98052",
    city: "Redmond",
    zip: "98052",
    value: 1065000,
    mortgage: 520000,
    beds: 4,
    baths: 2.5,
    sqft: 2210,
  },
  {
    address: "913 6th Ave W, Kirkland, WA 98033",
    city: "Kirkland",
    zip: "98033",
    value: 1385000,
    mortgage: 625000,
    beds: 4,
    baths: 3,
    sqft: 2460,
  },
];

const localTaxByZip = {
  "98178": { label: "King County / Seattle-area estimate", rate: 0.005 },
  "98040": { label: "King County / Mercer Island estimate", rate: 0.005 },
  "98052": { label: "King County / Redmond estimate", rate: 0.005 },
  "98033": { label: "King County / Kirkland estimate", rate: 0.005 },
  default: { label: "Estimated local transfer tax", rate: 0.005 },
};

const marketByZip = {
  "98178": { sold: 21, dom: 17, listSale: "97.8%", active: 34, median: 715000, demand: "Strong" },
  "98040": { sold: 14, dom: 11, listSale: "99.1%", active: 19, median: 1525000, demand: "High" },
  "98052": { sold: 28, dom: 9, listSale: "100.4%", active: 42, median: 1110000, demand: "High" },
  "98033": { sold: 24, dom: 10, listSale: "100.1%", active: 31, median: 1325000, demand: "High" },
};

const nearbySalesBase = [
  { address: "Nearby Sale 1", price: 1210000, detail: "3 bed • 2 bath • Sold in 8 days", delta: "+2.1% over list" },
  { address: "Nearby Sale 2", price: 1325000, detail: "4 bed • 3 bath • Sold in 12 days", delta: "+1.4% over list" },
  { address: "Nearby Sale 3", price: 1175000, detail: "3 bed • 2.5 bath • Sold in 6 days", delta: "+3.0% over list" },
];

const sellerPages = {
  "/seller-closing-costs-washington": {
    eyebrow: "Washington seller costs",
    title: "Washington Seller Closing Costs",
    description: "Understand the main costs that affect your bottom line before you list, accept an offer, or plan your next move.",
    sections: [
      {
        heading: "What sellers usually pay at closing",
        text: "Selling a home is not just about the final sale price. Your actual walk-away number depends on mortgage payoff, commission, excise taxes, title and escrow fees, local taxes, negotiated credits, and any agreed seller-paid costs.",
        bullets: [
          "Real estate commission or listing compensation",
          "Mortgage payoff and any remaining loan charges",
          "Washington REET and possible local transfer tax",
          "Title, escrow, recording, and closing fees",
          "Seller credits, repairs, or concessions negotiated in the offer",
        ],
      },
      {
        heading: "Why seller net proceeds matter more than list price",
        text: "A higher list price does not automatically mean a better result. If a home sits too long, requires price reductions, or attracts offers with large concessions, the final net can be lower than a properly positioned listing that creates stronger buyer urgency.",
        bullets: [
          "Net proceeds help you plan your next purchase budget",
          "Knowing costs early reduces surprises during escrow",
          "Offer terms can matter as much as the offer price",
        ],
      },
      {
        heading: "Washington REET and local taxes",
        text: "Washington sellers should pay close attention to transfer taxes because they can materially affect net proceeds. The graduated state REET applies to portions of the selling price, and local transfer tax may apply. Confirm actual jurisdiction rates before closing.",
      },
      {
        heading: "How to use this information before listing",
        text: "Before choosing a pricing strategy, run a preliminary net sheet using a realistic sale price, mortgage payoff, commission, and tax estimate. Then compare different scenarios to understand how price, concessions, and timing affect your final walk-away amount.",
      },
    ],
  },
  "/washington-reet-tax-calculator": {
    eyebrow: "REET tax guide",
    title: "Washington REET Tax Calculator",
    description: "Estimate Washington real estate excise tax and understand how sale price brackets can affect seller proceeds.",
    sections: [
      {
        heading: "What is REET?",
        text: "REET stands for Real Estate Excise Tax. In Washington, it is a transfer tax typically paid when real property is sold. For sellers, it is one of the most important closing cost items to understand because it can change meaningfully based on the sale price.",
      },
      {
        heading: "How the bracket system works in this calculator",
        text: "This calculator applies each graduated state REET rate to the portion of the sale price in that tier, using the selected closing-year schedule. It is a planning estimate, not a final settlement statement.",
        bullets: [
          "Through December 2026, the first $525,000 is taxed at 1.10%; higher portions use the next graduated rates.",
          "Starting January 2027, the first threshold rises to $551,000; subsequent thresholds rise to $1,551,000 and $3,051,000.",
          "Only the portion within each bracket uses that bracket's rate.",
          "Local transfer tax varies by jurisdiction; the calculator uses an estimate.",
        ],
      },
      {
        heading: "Why REET should be shown clearly",
        text: "Many sellers focus heavily on commission but overlook transfer taxes. Showing REET clearly helps sellers understand the true cost of selling and makes the net proceeds estimate feel more transparent and trustworthy.",
      },
      {
        heading: "When to verify the final amount",
        text: "The final REET amount should always be verified before closing with current state/local rules, escrow, title, and transaction-specific details. This page is designed as a planning tool, not a final settlement statement.",
      },
    ],
  },
  "/how-to-price-your-home-seattle": {
    eyebrow: "Pricing strategy",
    title: "How To Price Your Home In Seattle",
    description: "Learn how pricing affects buyer demand, days on market, negotiation leverage, and your final net proceeds.",
    sections: [
      {
        heading: "Pricing is positioning",
        text: "Your list price tells the market where your home fits compared to competing homes. A strong pricing strategy considers recent sales, active competition, buyer demand, property condition, interest rates, and the urgency level you want to create.",
      },
      {
        heading: "The risk of overpricing",
        text: "Overpricing can reduce early activity, weaken urgency, and cause buyers to wonder what is wrong with the property. In many cases, the first two weeks are the most important window for attention, showings, and strong offers.",
        bullets: [
          "Fewer showings and lower online engagement",
          "Longer days on market",
          "More pressure to reduce price later",
          "Buyers may negotiate harder after a price drop",
        ],
      },
      {
        heading: "How active listings affect your strategy",
        text: "Buyers compare homes side-by-side. If similar homes are priced more aggressively, updated better, or located more favorably, your price needs to account for that competition. Pricing should reflect what buyers can choose today, not just what similar homes sold for months ago.",
      },
      {
        heading: "Price versus net proceeds",
        text: "The highest asking price is not always the best strategy. A more accurate price can create stronger demand, better terms, fewer concessions, and a cleaner closing. The goal is not just to list high — it is to maximize your final net result.",
      },
    ],
  },
  "/what-to-fix-before-selling": {
    eyebrow: "Seller prep",
    title: "What To Fix Before Selling",
    description: "Prioritize updates that improve buyer perception, photography, and marketability without overspending before you list.",
    sections: [
      {
        heading: "Focus on buyer perception first",
        text: "The best pre-listing improvements usually make the home feel cleaner, brighter, better maintained, and easier for buyers to imagine living in. You do not need to remodel everything to create a strong first impression.",
        bullets: [
          "Fresh paint in neutral tones",
          "Improved lighting and clean fixtures",
          "Landscaping and curb appeal cleanup",
          "Decluttering, deep cleaning, and staging preparation",
          "Minor flooring, trim, wall, and hardware touchups",
        ],
      },
      {
        heading: "Repairs buyers notice during showings",
        text: "Small visible defects can cause buyers to assume larger maintenance issues exist. Addressing obvious items before listing can reduce buyer objections and help the home show better in photos and tours.",
      },
      {
        heading: "What not to overdo",
        text: "Large remodels shortly before selling can be risky unless the numbers clearly support the investment. Kitchens, bathrooms, and major systems may improve value, but they can also cost more than sellers recover if done without a clear pricing plan.",
        bullets: [
          "Avoid highly personal design choices",
          "Be cautious with expensive remodels close to listing",
          "Do not spend heavily without comparing likely resale impact",
        ],
      },
      {
        heading: "Build a prep plan before spending money",
        text: "The smartest approach is to review value, competition, timeline, and likely buyer expectations first. Then decide which improvements support price, speed, and confidence — and which ones are not worth doing.",
      },
    ],
  },
  "/seller-net-sheet-calculator": {
    eyebrow: "Seller proceeds",
    title: "Seller Net Sheet Calculator",
    description: "Estimate your proceeds after mortgage payoff, commission, Washington REET, local taxes, and closing costs.",
    sections: [
      {
        heading: "What a seller net sheet shows",
        text: "A seller net sheet estimates how much money you may receive after the major costs of selling are deducted from the sale price. It is one of the most useful planning tools for homeowners considering a sale.",
      },
      {
        heading: "The core numbers to include",
        text: "The most important inputs are estimated sale price, mortgage payoff, real estate commission, transfer taxes, and title/escrow costs. Once those are entered, you can quickly test different sale price scenarios.",
        bullets: [
          "Estimated sale price",
          "Mortgage payoff",
          "Commission rate",
          "WA REET and local transfer tax",
          "Title and escrow estimate",
        ],
      },
      {
        heading: "How sellers can use the estimate",
        text: "A net sheet can help you decide whether selling makes sense now, how much cash may be available for your next home, and what price range supports your financial goals. It also helps compare offers beyond the headline purchase price.",
      },
      {
        heading: "Estimate now, verify later",
        text: "The calculator gives a useful planning estimate, but final numbers should be verified with title, escrow, loan payoff, and current transaction details before making a final decision.",
      },
    ],
  },
  "/best-time-to-sell-seattle": {
    eyebrow: "Timing the market",
    title: "Best Time To Sell In Seattle",
    description: "Review seasonality, buyer demand, inventory, and preparation timing before deciding when to list.",
    sections: [
      {
        heading: "Timing depends on more than the calendar",
        text: "Spring and early summer often bring stronger buyer activity, but the best time to sell depends on your property type, local inventory, interest rates, pricing strategy, and your personal timeline.",
      },
      {
        heading: "Buyer demand and inventory",
        text: "A strong seller market usually has active buyers, limited competing inventory, and homes moving quickly. If inventory rises or buyers become more cautious, pricing and presentation become even more important.",
        bullets: [
          "Recent comparable sales",
          "Active listings competing with your home",
          "Average days on market",
          "Price reductions in your area",
          "Buyer demand by price point",
        ],
      },
      {
        heading: "Preparation timeline",
        text: "Many sellers benefit from planning 30 to 60 days before listing. That gives time to review pricing, complete high-impact prep, schedule photography, organize documents, and build a stronger launch strategy.",
      },
      {
        heading: "Sell first or buy first?",
        text: "Timing also depends on your next move. Homeowners buying another property may need to coordinate loan approval, sale proceeds, occupancy, rent-back terms, or temporary housing. A seller strategy should account for both the sale and the next purchase.",
      },
    ],
  },
};

const sellerResources = [
  {
    title: "Washington Seller Closing Costs",
    href: "/seller-closing-costs-washington",
    description: "Understand commission, REET tax, escrow fees, and estimated seller expenses.",
    cta: "Explore Seller Costs",
  },
  {
    title: "Washington REET Tax Calculator",
    href: "/washington-reet-tax-calculator",
    description: "Learn how Washington excise tax works and estimate transfer taxes by price tier.",
    cta: "View REET Guide",
  },
  {
    title: "How To Price Your Home",
    href: "/how-to-price-your-home-seattle",
    description: "Review pricing strategy, market positioning, and buyer competition before listing.",
    cta: "See Pricing Strategy",
  },
  {
    title: "What To Fix Before Selling",
    href: "/what-to-fix-before-selling",
    description: "Discover which repairs and updates may improve value — and what to skip.",
    cta: "View Prep Guide",
  },
  {
    title: "Seller Net Sheet Calculator",
    href: "/seller-net-sheet-calculator",
    description: "Estimate your proceeds using mortgage payoff, commission, taxes, and closing fees.",
    cta: "Open Calculator",
  },
  {
    title: "Best Time To Sell In Seattle",
    href: "/best-time-to-sell-seattle",
    description: "Analyze seasonality, buyer demand, inventory, and timing trends in your area.",
    cta: "See Timing Trends",
  },
];

const curatedReviews = [
  {
    source: "Zillow",
    quote:
      "We first worked with Joe over 10 years ago and recently came back to him again after a frustrating experience elsewhere. He listened carefully, understood our goals, and made the process feel strategic and comfortable from start to finish.",
    name: "Hyung Lim",
    detail: "Bought a home in Renton, WA",
  },
  {
    source: "Zillow",
    quote:
      "Joe helped us buy our first home, then later helped us sell it and purchase our next one. Fantastic experience throughout the entire process and someone we’d absolutely work with again.",
    name: "cmccoy142",
    detail: "Bought & sold in Tacoma, WA",
  },
  {
    source: "Zillow",
    quote:
      "Our sale involved a complex 1031 exchange, and Joe handled everything with excellent communication and strong market knowledge throughout the transaction.",
    name: "klf300",
    detail: "Sold in Seattle, WA",
  },
  {
    source: "Zillow",
    quote:
      "Joe made selling our rental property feel easy and helped us maximize value. We were so happy with the process that we immediately planned to list another property with him.",
    name: "Kaylee",
    detail: "Sold in Federal Way, WA",
  },
  {
    source: "RealSatisfied",
    quote:
      "Joe is a true professional. He stayed calm and gave me great advice throughout the sale of our house. I would recommend him to anyone trying to maximize the value of their sale.",
    name: "Dave Biehn",
    detail: "Seller Client",
  },
  {
    source: "RealSatisfied",
    quote:
      "Joe was extremely patient with me and explained everything I needed to know on my first home purchase. He was honest, up-front, and made me feel like I was in good hands.",
    name: "Austin Hirsch",
    detail: "First-Time Buyer",
  },
  {
    source: "RealSatisfied",
    quote:
      "Joe is thoughtful and professional, making the experience of buying and selling real estate as stress free as possible. He knows the market well, listens to his clients, and goes above and beyond.",
    name: "Ginnie N",
    detail: "Buyer & Seller Client",
  },
];


// Google Maps browser key is injected by Vite at build time. Restrict it to the
// deployed website and Maps JavaScript API + Places API (New) in Google Cloud.
const GOOGLE_MAPS_BROWSER_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "").trim();
let placesLibraryPromise;
function loadPlacesLibrary() {
  if (window.google?.maps?.importLibrary) return window.google.maps.importLibrary("places");
  if (!GOOGLE_MAPS_BROWSER_KEY) return Promise.reject(new Error("No browser key configured"));
  if (!placesLibraryPromise) {
    placesLibraryPromise = new Promise((resolve, reject) => {
      const callbackName = "__sellerInsightGoogleMapsReady";
      const script = document.createElement("script");
      const timeout = setTimeout(() => finish(new Error("Address service timed out")), 12000);
      let done = false;
      function finish(error, library) {
        if (done) return;
        done = true;
        clearTimeout(timeout);
        if (error) { script.remove(); reject(error); } else { resolve(library); }
      }
      window[callbackName] = async () => {
        try { finish(null, await window.google.maps.importLibrary("places")); }
        catch (error) { finish(error); }
      };
      script.async = true;
      script.onerror = () => finish(new Error("Address service could not load"));
      script.src = "https://maps.googleapis.com/maps/api/js?" + new URLSearchParams({
        key: GOOGLE_MAPS_BROWSER_KEY, v: "weekly", loading: "async", callback: callbackName,
        language: "en", region: "US"
      });
      document.head.appendChild(script);
    }).catch(error => { placesLibraryPromise = null; throw error; });
  }
  return placesLibraryPromise;
}

function SellerAddressInput({ value, onChange, onSubmit, disabled, onResolving }) {
  const enabled = Boolean(GOOGLE_MAPS_BROWSER_KEY);
  const [focused, setFocused] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [status, setStatus] = useState("idle");
  const generation = useRef(0);
  const session = useRef(null);
  const picked = useRef("");
  const resolving = useRef(false);
  const inputRef = useRef(null);
  const blurTimer = useRef(null);
  const touchGesture = useRef(null);
  useEffect(() => () => clearTimeout(blurTimer.current), []);
  const listId = React.useId();
  const query = value.trim();
  // A ZIP-only search stays entirely on the existing SimplyRETS path.
  const canSuggest = enabled && focused && !disabled && query.length >= 4 &&
    /\d/.test(query) && /[a-z]/i.test(query) && query !== picked.current && !resolving.current;
  useEffect(() => {
    if (!canSuggest) return;
    const id = ++generation.current;
    setSuggestions([]); setActiveIndex(-1); setStatus("loading");
    const timer = setTimeout(async () => {
      try {
        const { AutocompleteSuggestion, AutocompleteSessionToken } = await loadPlacesLibrary();
        if (generation.current !== id) return;
        if (!session.current || Date.now() - session.current.started > 120000) {
          session.current = { token: new AutocompleteSessionToken(), started: Date.now() };
        }
        const { suggestions: results } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
          input: query, sessionToken: session.current.token, includedRegionCodes: ["us"],
          locationBias: { south: 45.5, west: -124.9, north: 49.05, east: -116.8 },
          language: "en-US", region: "us"
        });
        if (generation.current !== id) return;
        const options = (results || []).map(item => item.placePrediction).filter(Boolean)
          .filter(prediction => !prediction.types?.length || prediction.types.some(type =>
            ["street_address", "premise", "subpremise", "route"].includes(type))).slice(0, 5);
        setSuggestions(options); setStatus(options.length ? "ready" : "empty");
      } catch {
        if (generation.current === id) { setSuggestions([]); setStatus("error"); session.current = null; }
      }
    }, 350);
    return () => { clearTimeout(timer); if (generation.current === id) generation.current++; };
  }, [canSuggest, query]);

  const close = () => {
    clearTimeout(blurTimer.current);
    touchGesture.current = null;
    if (!resolving.current) { generation.current++; setStatus(old => ["error","detailError","incomplete","selected"].includes(old) ? old : "idle"); }
    setFocused(false); setSuggestions([]); setActiveIndex(-1);
  };
  // Safari can blur the input before dispatching the option's click.
  // Keep the dropdown mounted across a tap, and select on pointer release.
  const scheduleClose = () => {
    clearTimeout(blurTimer.current);
    if (touchGesture.current) return;
    blurTimer.current = setTimeout(close, 200);
  };
  const update = (text) => {
    clearTimeout(blurTimer.current);
    touchGesture.current = null;
    generation.current++; picked.current = ""; resolving.current = false; onResolving(false); setFocused(true);
    if (!text.trim()) session.current = null;
    setSuggestions([]); setActiveIndex(-1); setStatus("idle");
    onChange(text);
  };
  const select = async prediction => {
    if (!prediction || resolving.current) return;
    clearTimeout(blurTimer.current);
    touchGesture.current = null;
    const id = ++generation.current;
    resolving.current = true; onResolving(true); setFocused(false);
    setSuggestions([]); setActiveIndex(-1); setStatus("selecting");
    session.current = null;

    // Commit what the homeowner actually tapped immediately, even if the
    // follow-up Place Details request is slow or returns incomplete data.
    const stripCountry = text => String(text || "").replace(/,\s*(USA|United States)\s*$/i, "").trim();
    const chosenText = stripCountry(prediction.text?.toString());
    if (chosenText) { picked.current = chosenText; onChange(chosenText); }
    inputRef.current?.blur();
    let detailTimer;
    try {
      const place = prediction.toPlace();
      await Promise.race([
        place.fetchFields({ fields: ["formattedAddress", "addressComponents"] }),
        new Promise((_, reject) => { detailTimer = setTimeout(() => reject(new Error("Address details timed out")), 12000); })
      ]);
      if (id !== generation.current) return;
      const components = place.addressComponents || [];
      const component = type => components.find(c => c.types?.includes(type));
      const zip = component("postal_code")?.longText?.match(/^\d{5}$/)?.[0];
      let address = stripCountry(place.formattedAddress) || chosenText;
      if (zip && !/\b\d{5}(?:-\d{4})?\s*$/.test(address)) address += " " + zip;
      if (address) { picked.current = address; onChange(address); }
      if (!address || !/\b\d{5}(?:-\d{4})?\s*$/.test(address) || !component("street_number")) {
        setStatus("incomplete"); return;
      }
      setStatus("selected");
    } catch {
      if (id === generation.current) setStatus(chosenText ? "detailError" : "error");
    } finally {
      clearTimeout(detailTimer);
      if (id === generation.current) { resolving.current = false; onResolving(false); }
    }
  };

  const startOptionGesture = (event, index) => {
    clearTimeout(blurTimer.current);
    if (event.pointerType === "mouse") {
      event.preventDefault();
      return;
    }
    touchGesture.current = {
      index, pointerId: event.pointerId, x: event.clientX, y: event.clientY, moved: false
    };
  };
  const moveOptionGesture = event => {
    const gesture = touchGesture.current;
    if (gesture && gesture.pointerId === event.pointerId &&
        Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 12) {
      gesture.moved = true;
    }
  };
  const endOptionGesture = (event, index, prediction) => {
    const gesture = touchGesture.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    touchGesture.current = null;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!gesture.moved && gesture.index === index &&
        event.clientX >= bounds.left && event.clientX <= bounds.right &&
        event.clientY >= bounds.top && event.clientY <= bounds.bottom &&
        Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) <= 12) {
      event.preventDefault();
      select(prediction);
    } else if (document.activeElement !== inputRef.current) {
      scheduleClose();
    }
  };
  const cancelOptionGesture = () => {
    touchGesture.current = null;
    if (document.activeElement !== inputRef.current) scheduleClose();
  };

  const open = focused && status === "ready" && suggestions.length > 0 && !disabled;
  return (
    <div className="relative">
      <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
        <Search className="shrink-0 text-slate-400" size={20} />
        <input ref={inputRef} disabled={disabled} value={value}
          onChange={e => update(e.target.value)} onFocus={() => { clearTimeout(blurTimer.current); setFocused(true); }} onBlur={scheduleClose}
          onKeyDown={e => {
            if (e.key === "ArrowDown" && open) {
              e.preventDefault(); setActiveIndex(i => (i + 1) % suggestions.length);
            } else if (e.key === "ArrowUp" && open) {
              e.preventDefault(); setActiveIndex(i => i <= 0 ? suggestions.length - 1 : i - 1);
            } else if (e.key === "Escape") {
              e.preventDefault(); close();
            } else if (e.key === "Enter" && !e.nativeEvent.isComposing) {
              e.preventDefault();
              if (resolving.current || disabled) return;
              if (open && activeIndex >= 0) select(suggestions[activeIndex]);
              else { close(); onSubmit(); }
            }
          }}
          role={enabled ? "combobox" : undefined}
          aria-autocomplete={enabled ? "list" : undefined}
          aria-expanded={enabled ? open : undefined}
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open && activeIndex >= 0 ? listId + "-" + activeIndex : undefined}
          aria-label="Home address including ZIP code" autoComplete="off"
          placeholder={enabled ? "Start typing your home address" : "Enter your address including ZIP code"}
          className="min-w-0 flex-1 bg-transparent text-base font-medium outline-none placeholder:text-slate-400" />
        {(status === "loading" || status === "selecting") && <Loader2 aria-hidden="true" size={17} className="shrink-0 animate-spin text-blue-700" />}
        {status === "selected" && <CheckCircle2 aria-hidden="true" size={18} className="shrink-0 text-emerald-600" />}
      </div>
      {open && (
        <div className="mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <ul role="listbox" id={listId} aria-label="Suggested home addresses" className="max-h-64 divide-y divide-slate-100 overflow-y-auto">
            {suggestions.map((prediction,index) => (
              <li key={prediction.placeId || index} role="presentation">
                <button type="button" tabIndex={-1} id={listId + "-" + index} role="option"
                  aria-selected={activeIndex === index} onMouseEnter={() => setActiveIndex(index)}
                  onPointerDown={event => startOptionGesture(event, index)}
                  onPointerMove={moveOptionGesture}
                  onPointerUp={event => endOptionGesture(event, index, prediction)}
                  onPointerCancel={cancelOptionGesture}
                  onClick={() => select(prediction)}
                  className={"flex w-full cursor-pointer touch-pan-y select-none items-start gap-3 px-3 py-3 text-left text-sm leading-5 " +
                    (activeIndex === index ? "bg-blue-50 text-blue-950" : "bg-white text-slate-800 hover:bg-slate-50")}>
                  <MapPin size={17} className="mt-0.5 shrink-0 text-blue-700" />
                  <span>{prediction.text.toString()}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="border-t border-slate-100 px-3 py-2 text-right">
            <span translate="no" style={{fontFamily:"Roboto,Arial,sans-serif", fontSize:"1rem", fontWeight:400, whiteSpace:"nowrap", color:"#5e5e5e"}}>Google Maps</span>
          </div>
        </div>
      )}
      <div aria-live="polite" className="text-xs text-slate-600">
        {status === "loading" && focused && <p className="px-1 pt-2">Finding matching addresses…</p>}
        {status === "empty" && focused && <p className="px-1 pt-2">No address suggestions. You can enter the full address and ZIP manually.</p>}
        {status === "selecting" && <p className="px-1 pt-2">Confirming address…</p>}
        {status === "incomplete" && <p className="px-1 pt-2">Please enter the complete street address and five-digit ZIP manually.</p>}
        {status === "detailError" && <p className="px-1 pt-2">Your selected address is saved in the field. Please confirm the street address and ZIP before continuing.</p>}
        {status === "error" && <p className="px-1 pt-2">Address suggestions are unavailable. You can still enter your address and ZIP manually.</p>}
      </div>
    </div>
  );
}

export default function SellerEducationMobileFirstHomepage() {
  const [activePagePath, setActivePagePath] = useState(null);
  const activeSellerPage = activePagePath ? sellerPages[activePagePath] : null;
  const [menuOpen, setMenuOpen] = useState(false);
  const [addressQuery, setAddressQuery] = useState("");
  const [addressResolving, setAddressResolving] = useState(false);
  const [selectedHome, setSelectedHome] = useState(null);
  const [listingData, setListingData] = useState({ active: [], closed: [], activeError: false, closedError: false, lastUpdate: null });
  const [profile,setProfile] = useState({...EMPTY_PROFILE});
  const [filters,setFilters] = useState({...DEFAULT_FILTERS});
  const [geoStatus,setGeoStatus] = useState("idle");
  const [geoMessage,setGeoMessage] = useState("");
  const geoRequest=useRef(0);
  const [searchError, setSearchError] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showLead, setShowLead] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showReetBreakdown, setShowReetBreakdown] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState("idle");
  const [deliveryMessage, setDeliveryMessage] = useState("");
  const [reviewSource, setReviewSource] = useState("Zillow");
  const [form, setForm] = useState({ name: "", phone: "", email: "", timeline: "" });
  const [calc, setCalc] = useState({
    value: 945000,
    mortgage: 420000,
    commissionRate: 5.0,
    titleEscrowFee: TITLE_ESCROW_FEE,
    reetYear: defaultReetYear(),
  });

  const displayedReviews = useMemo(
    () => curatedReviews.filter((review) => review.source === reviewSource),
    [reviewSource]
  );

  const filteredSuggestions = useMemo(() => {
    if (!addressQuery.trim()) return addressSuggestions;
    return addressSuggestions.filter((item) =>
      item.address.toLowerCase().includes(addressQuery.toLowerCase())
    );
  }, [addressQuery]);

  const closedResults = useMemo(() => prepareSellerListings(listingData.closed, selectedHome, true), [listingData.closed, selectedHome]);
  const activeResults = useMemo(() => prepareSellerListings(listingData.active, selectedHome, false), [listingData.active, selectedHome]);
  const allNearbySales = useMemo(()=>addDistances(closedResults.listings,profile.coordinates),[closedResults.listings,profile.coordinates]);
  const allCompetingListings = useMemo(()=>addDistances(activeResults.listings,profile.coordinates),[activeResults.listings,profile.coordinates]);
  const nearbySales = useMemo(()=>filterSellerListings(allNearbySales,profile,filters,true),[allNearbySales,profile,filters]);
  const competingListings = useMemo(()=>filterSellerListings(allCompetingListings,profile,filters,false),[allCompetingListings,profile,filters]);
  const sample = useMemo(()=>buildMarketSample(allNearbySales,allCompetingListings,listingData),[allNearbySales,allCompetingListings,listingData]);
  const estimate = useMemo(()=>buildIllustrativeValue(allNearbySales,profile,selectedHome,listingData.closedError),[allNearbySales,profile,selectedHome,listingData.closedError]);
  const market = { demand:"Unavailable", sold:sample.soldCount, active:sample.activeCount, dom:sample.avgDom.value, listSale:sample.saleToList.value, median:sample.medianSold.value };
  const closeReport = React.useCallback(()=>setShowReport(false),[]);


  const reetBreakdown = useMemo(() => getWashingtonREETBreakdown(calc.value,calc.reetYear), [calc.value,calc.reetYear]);
  const localTax = selectedHome ? localTaxByZip[selectedHome.zip] || localTaxByZip.default : localTaxByZip.default;

  const buyerPaymentEstimate = useMemo(() => {
    const downPaymentPercent = 20;
    const interestRate = 6.75;
    const annualTaxes = calc.value * 0.01;
    const annualInsurance = 1800;

    const downPayment = calc.value * (downPaymentPercent / 100);
    const loanAmount = calc.value - downPayment;

    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = 30 * 12;

    const principalAndInterest =
      loanAmount > 0
        ? (loanAmount * monthlyRate) /
          (1 - Math.pow(1 + monthlyRate, -numberOfPayments))
        : 0;

    const monthlyTaxes = annualTaxes / 12;
    const monthlyInsurance = annualInsurance / 12;

    return {
      downPaymentPercent,
      interestRate,
      loanAmount,
      principalAndInterest,
      monthlyTaxes,
      monthlyInsurance,
      total:
        principalAndInterest + monthlyTaxes + monthlyInsurance,
    };
  }, [calc.value]);

  const totals = useMemo(() => {
    const commission = calc.value * (calc.commissionRate / 100);
    const stateReet = calculateWashingtonREET(calc.value,calc.reetYear);
    const localTransferTax = calc.value * (localTax.rate || 0);
    const excise = stateReet + localTransferTax;
    const effectiveExciseRate = calc.value > 0 ? (excise / calc.value) * 100 : 0;
    const totalClosingCosts = commission + excise + calc.titleEscrowFee;
    const net = calc.value - calc.mortgage - totalClosingCosts;

    return { commission, stateReet, localTransferTax, excise, effectiveExciseRate, totalClosingCosts, net };
  }, [calc, localTax]);

  const reetTestsPassed = useMemo(() => {
    return REET_TEST_CASES.every(({ salePrice, expected, year }) =>
      Math.abs(calculateWashingtonREET(salePrice,year)-expected)<0.001
    );
  }, []);

  const timingScore = null;

  const pricingStrategies = useMemo(() => {
    const roundTo900 = (value) => Math.max(0, Math.round(value / 10000) * 10000 - 100);

    return [
      {
        label: "Aggressive",
        price: roundTo900(calc.value * 0.985),
        tone: "Creates early urgency",
        summary: "Designed to compete hard against active listings and encourage faster buyer response.",
        bullets: ["More showing activity", "Stronger first-week attention", "Potentially less room for concessions"],
      },
      {
        label: "Balanced",
        price: roundTo900(calc.value * 1.005),
        tone: "Most likely launch strategy",
        summary: "Balances pricing confidence with buyer search behavior and nearby competition.",
        bullets: ["Strong exposure", "Defensible value range", "Best fit for most sellers"],
        featured: true,
      },
      {
        label: "Premium",
        price: roundTo900(calc.value * 1.035),
        tone: "Tests upper market demand",
        summary: "Aims for higher upside, but may require stronger condition, presentation, and patience.",
        bullets: ["Higher potential ceiling", "More sensitive to competition", "Longer market time risk"],
      },
    ];
  }, [calc.value]);

  const analyzeTypedAddress = async () => {
    if (isAnalyzing) return;
    const address = addressQuery.trim();
    const zip = address.match(/\b(\d{5})(?:-\d{4})?\s*$/)?.[1];
    if (!zip) { setSearchError("Enter your address including a five-digit ZIP code."); return; }
    setSearchError(""); setIsAnalyzing(true); setSelectedHome(null);
    setShowLead(false); setSubmitted(false); setShowReport(false);
    geoRequest.current++; setGeoStatus("idle"); setGeoMessage("");
    setProfile({...EMPTY_PROFILE});setFilters({...DEFAULT_FILTERS});
    setListingData({ active: [], closed: [], activeError: false, closedError: false, lastUpdate:null });
    const load = async (status) => {
      const response = await fetch(`/api/search?zip=${encodeURIComponent(zip)}&status=${status}&limit=50`,{signal:AbortSignal.timeout(20000)});
      const data = await response.json();
      if (!response.ok || !data.success || !Array.isArray(data.listings)) throw new Error("Listing search failed");
      return {listings:data.listings.filter(item => item && typeof item === "object" && String(item.zip ?? "").slice(0, 5) === zip && item.status === status),lastUpdate:listingText(data.lastUpdate)||null};
    };
    try {
      const [active, closed] = await Promise.allSettled([load("Active"), load("Closed")]);
      const activeListings=active.status==="fulfilled"?active.value.listings:[];
      const closedListings=closed.status==="fulfilled"?closed.value.listings.sort((a,b)=>(listingDateMillis(b.closeDate)??0)-(listingDateMillis(a.closeDate)??0)):[];
      const exact=[...activeListings,...closedListings].find(item=>isSubjectListing(item,{address,zip}));
      const refresh=[active.status==="fulfilled"?active.value.lastUpdate:null,closed.status==="fulfilled"?closed.value.lastUpdate:null].filter(Boolean);
      setListingData({active:activeListings,closed:closedListings,activeError:active.status==="rejected",closedError:closed.status==="rejected",lastUpdate:refresh[0]||null});
      setProfile(profileFromRecord(exact));
      setSelectedHome({address,zip,city:listingText(exact?.city)||"ZIP "+zip});
      setTimeout(() => document.querySelector("#dashboard")?.scrollIntoView({ behavior: "smooth" }), 50);
    } finally { setIsAnalyzing(false); }
  };

  const locateSubject = async () => {
    if(!selectedHome || geoStatus==="loading"||!subjectAddressProvided(selectedHome.address))return;
    const id=++geoRequest.current;setGeoStatus("loading");setGeoMessage("");
    try{
      const response=await fetch("/api/geocode",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({address:selectedHome.address}),signal:AbortSignal.timeout(14000)});
      const data=await response.json();
      if(id!==geoRequest.current)return;
      const coordinates=validCoordinates(data.latitude,data.longitude);
      if(!response.ok||data.success!==true||!coordinates)throw new Error(data.error||"No unique address match.");
      setProfile(prev=>({...prev,coordinates,locationSource:"U.S. Census Geocoder (approximate)",matchedAddress:listingText(data.matchedAddress)}));
      setGeoStatus("ready");setGeoMessage("Approximate location found. Compare distances within the returned ZIP records.");
    }catch(error){
      if(id!==geoRequest.current)return;
      setGeoStatus("error");setGeoMessage(error.message||"Location lookup unavailable. ZIP comparison still works.");
    }
  };

  const applyIllustrativeMidpoint=()=>{
    if(!estimate.ready||estimate.midpoint<200000||estimate.midpoint>4000000)return;
    setCalc(prev=>({...prev,value:estimate.midpoint}));
    document.querySelector("#net")?.scrollIntoView({behavior:"smooth"});
  };

  const updateCalc = (field, value) => {
    const numeric = parseNumber(value);
    setCalc((prev) => ({ ...prev, [field]: numeric }));
  };

  const sellerInsightData = useMemo(() => {
    const property = {
      address: selectedHome?.address || addressQuery || "Property Address Not Selected",
      city: selectedHome?.city || "",
      zip: selectedHome?.zip || "",
      beds: subjectNumbers(profile).beds,
      baths: subjectNumbers(profile).baths,
      sqft: subjectNumbers(profile).sqft,
      estimatedValue: estimate.ready ? estimate.midpoint : null,
      assumedSalePrice: calc.value,
      mortgagePayoff: calc.mortgage,
    };

    const marketStats = {
      zip: property.zip,
      demand: market.demand,
      recentSalesCount: market.sold,
      activeListingsCount: market.active,
      averageDaysOnMarket: market.dom,
      saleToListRatio: market.listSale,
      medianPrice: market.median,
      timingScore,
    };

    const financials = {
      calculator: {
        estimatedSalePrice: calc.value,
        mortgagePayoff: calc.mortgage,
        commissionRate: calc.commissionRate,
        titleEscrowFee: calc.titleEscrowFee,
      },
      totals,
      buyerPaymentEstimate,
      taxes: {
        reetBreakdown,
        localTax,
      },
    };

    const strategy = {
      pricingRecommendations: pricingStrategies,
      insightSections: [
        "Seller Preview",
        "Recent Nearby Sales",
        "Buyer Demand Snapshot",
        "Seller Insight Score™",
        "Competing Listings",
        "Pricing Position Analyzer",
        "Market Timing Forecast",
        "Seller Action Plan",
        "Net Proceeds Calculator",
      ],
      primaryRecommendation:
        pricingStrategies.find((item) => item.featured)?.label ||
        pricingStrategies[1]?.label ||
        "Balanced",
    };

    const contact = {
      name: form.name,
      phone: form.phone,
      email: form.email,
      timeline: form.timeline,
    };

    const sellerReportPayload = {
      reportType: "Seller Strategy Report",
      brand: "Seller Insight",
      preparedBy: {
        name: ADVISOR_NAME,
        title: ADVISOR_TITLE,
        brokerage: BROKERAGE_NAME,
      },
      contact,
      property,
      marketStats,
      nearbySales,
      activeCompetition: competingListings,
      pricingRecommendations: pricingStrategies,
      financials,
      strategy,
      compliance: {
        brokerage: BROKERAGE_NAME,
        idxDisclosure: IDX_DISCLOSURE,
        mlsDataTimestamp: MLS_DATA_TIMESTAMP,
        dmcaEmail: DMCA_EMAIL,
      },
      simplyRetsMapping: buildSimplyRetsMapping(),
      generatedAt: new Date().toISOString(),
    };

    const crmPayload = {
      source: "Seller Insight Website",
      leadType: "Seller",
      leadStage: submitted ? "Report Requested" : "Preview Viewed",
      contact,
      propertyAddress: property.address,
      propertyZip: property.zip,
      estimatedValue: property.estimatedValue,
      estimatedNetProceeds: totals.net,
      sellerInsightScore: timingScore,
      timeline: form.timeline,
      requestedReport: submitted,
      tags: [
        "Seller Insight",
        "Seller Lead",
        property.zip ? `ZIP ${property.zip}` : "ZIP Unknown",
        market.demand ? `Demand ${market.demand}` : "Demand Unknown",
      ],
      notes: `Seller preview for ${property.address}. Estimated value ${formatCurrency(property.estimatedValue)}. Estimated net ${formatCurrency(totals.net)}. Market demand ${market.demand}.`,
    };

    return {
      property,
      nearbySales,
      activeCompetition: competingListings,
      marketStats,
      pricingRecommendations: pricingStrategies,
      financials,
      strategy,
      sellerReportPayload,
      crmPayload,
      simplyRetsMapping: buildSimplyRetsMapping(),
    };
  }, [
    selectedHome,
    profile,
    estimate,
    addressQuery,
    calc,
    market,
    timingScore,
    nearbySales,
    competingListings,
    pricingStrategies,
    totals,
    buyerPaymentEstimate,
    reetBreakdown,
    localTax,
    form,
    submitted,
  ]);

  const buildSellerReportPayload = () => sellerInsightData.sellerReportPayload;

  const buildCrmPayload = () => sellerInsightData.crmPayload;

  const submitLead = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    setDeliveryStatus("sending");
    setDeliveryMessage("Generating seller report and preparing email...");

    try {
      const response = await fetch("/api/seller-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ report: buildSellerReportPayload(), crm: buildCrmPayload() }),
      });

      if (!response.ok) {
        throw new Error("Report endpoint is not connected yet.");
      }

      setDeliveryStatus("sent");
      setDeliveryMessage("Seller report sent successfully.");
    } catch (error) {
      setDeliveryStatus("demo");
      setDeliveryMessage("Demo mode: report preview is ready. Connect /api/seller-report to email the PDF automatically.");
    }

    setShowLead(false);
    setTimeout(() => setShowReport(true), 150);
  };

  const fullReportUnlocked = submitted;

  const requestReport = () => {
    if(!selectedHome){
      setSearchError("Enter an address or ZIP code first to prepare your seller report.");
      document.querySelector("#top")?.scrollIntoView({behavior:"smooth"});
      return;
    }
    setShowReport(true);
  };

  if (activeSellerPage) {
    return <SellerContentPage page={activeSellerPage} onBack={() => setActivePagePath(null)} onNavigate={setActivePagePath} />;
  }

  return (
    <div id="seller-insight-root" className="min-h-screen scroll-smooth bg-white pb-24 text-slate-950 antialiased md:pb-0">
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <Home size={22} />
            </div>
            <div className="leading-tight">
              <p className="text-lg font-bold tracking-tight text-slate-950">Seller Insight</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700">Seller intelligence platform</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
            <a href="#dashboard">Dashboard</a>
            <a href="#net">Net Sheet</a>
            <a href="#resources">Education</a>
            <a href="#reviews">Reviews</a>
          </nav>

          <a href="#top" className="hidden rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-800 md:inline-flex">
            Start With Address
          </a>

          <button className="rounded-xl border border-slate-200 p-2 md:hidden" aria-label="Open menu" onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-slate-100 bg-white md:hidden">
              <nav className="grid gap-1 px-4 py-4 text-sm font-semibold text-slate-700">
                {[["Start", "#top"], ["Dashboard", "#dashboard"], ["Net Sheet", "#net"], ["Education", "#resources"], ["Reviews", "#reviews"]].map(([label, href]) => (
                  <a key={label} href={href} onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 hover:bg-blue-50 hover:text-blue-700">{label}</a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="top">
        <section className="relative overflow-hidden border-b border-slate-100">
          <div className="absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-blue-50 to-white" />
          <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-12 pt-8 sm:px-6 md:grid-cols-[1.05fr_.95fr] md:items-center md:py-16 lg:gap-12 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700 shadow-sm">
                <Sparkles size={15} /> Seller intelligence platform
              </div>
              <h1 className="max-w-2xl text-4xl font-semibold leading-[0.98] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Know your numbers before you sell.
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base">
                Understand your home value, estimated net proceeds, buyer demand, and timing before you list.
              </p>

              <div className="mt-6 max-w-xl rounded-[1.7rem] border border-slate-200 bg-white p-3 shadow-lg shadow-blue-100">
                <SellerAddressInput value={addressQuery} disabled={isAnalyzing} onResolving={setAddressResolving}
                  onChange={value => { setAddressQuery(value); setSelectedHome(null); setSearchError(""); geoRequest.current++; setGeoMessage(""); setGeoStatus("idle"); }}
                  onSubmit={analyzeTypedAddress} />
                <button disabled={isAnalyzing || addressResolving} onPointerDown={event => { if (document.activeElement?.getAttribute("aria-label") === "Home address including ZIP code") event.preventDefault(); }} onClick={analyzeTypedAddress} className="mt-3 inline-flex w-full items-center justify-center rounded-2xl bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-100 transition hover:bg-blue-800 disabled:opacity-60">
                  See My Seller Insights
                </button>
                <p className="mt-2 px-1 text-xs text-slate-500">{GOOGLE_MAPS_BROWSER_KEY ? "Choose a matching address, or enter your full address or five-digit ZIP manually. Demo coverage is limited." : "Include a five-digit ZIP code. Demo coverage is limited."}</p>
                {GOOGLE_MAPS_BROWSER_KEY && <p className="mt-1 px-1 text-[11px] leading-4 text-slate-500">Address suggestions use Google Maps. See our <a href="#site-privacy" className="underline">privacy notice</a>.</p>}
                {searchError && <p role="alert" className="mt-2 text-sm text-red-700">{searchError}</p>}
              </div>

              <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3 shadow-sm">
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <ShieldCheck size={16} className="mt-0.5 shrink-0 text-blue-700" />
                  <p>
                    Built to help sellers understand proceeds, timing, taxes, and strategy — not just home value.
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-blue-100 pt-3 text-xs font-semibold text-slate-600">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600" />
                    Free Preview
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600" />
                    No Obligation
                  </span>
                  <span className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600" />
                    Address-First Experience
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.08 }} className="relative z-10 md:pl-4 lg:pl-8">
              <PreviewCard selectedHome={selectedHome} calc={calc} totals={totals} market={market} timingScore={timingScore} isAnalyzing={isAnalyzing} estimate={estimate} />
            </motion.div>
          </div>
        </section>

        <AnimatePresence>
          {isAnalyzing && (
            <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="px-4 py-14 text-center">
              <Loader2 className="mx-auto animate-spin text-blue-700" size={36} />
              <h2 className="mt-5 text-2xl font-semibold tracking-tight">Analyzing your local seller market...</h2>
              <p className="mt-2 text-sm text-slate-500">Retrieving available demo listing records.</p>
            </motion.section>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedHome && !isAnalyzing && (
            <motion.section id="dashboard" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Seller insights preview</p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Here’s your first look</h2>
                  <p className="mt-2 max-w-2xl text-slate-600">Based on {selectedHome.address}. Start with the quick market preview, then estimate your net proceeds.</p>
                </div>
                <a href="#net" className="rounded-2xl bg-blue-700 px-5 py-4 text-center text-sm font-bold text-white shadow-lg shadow-blue-100">Calculate Net Proceeds</a>
              </div>

              <p className="mt-4 rounded-xl bg-blue-50 p-4 text-sm text-slate-700">NWMLS demo dataset — not a live market report. The feed returns ZIP matches; optional filters narrow that sample, not the entire local market. Exact subject address matches are excluded. Any value range is an illustration from demo records, not a verified valuation. Buyer demand and timing scores remain unavailable.</p>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                <InsightCard icon={Home} label="Illustrative demo value" value={valueRangeText(estimate)} sub={estimate.ready?`${estimate.count} eligible demo sales · not a valuation`:"Enter home details and location to check eligibility"} />
                <InsightCard icon={BarChart3} label="Other active demo records" value={sample.activeCount===null?"Unavailable":String(sample.activeCount)} sub="Distinct priced properties in returned ZIP sample" />
                <InsightCard icon={CalendarDays} label="Other closed demo records" value={sample.soldCount===null?"Unavailable":String(sample.soldCount)} sub="Distinct priced properties in returned ZIP sample" />
              </div>
              <SellerPropertyFilters selectedHome={selectedHome} profile={profile} setProfile={setProfile} filters={filters} setFilters={setFilters} locate={locateSubject} geoStatus={geoStatus} geoMessage={geoMessage} closedCount={nearbySales.length} activeCount={competingListings.length} allClosed={allNearbySales.length} allActive={allCompetingListings.length} estimate={estimate}/>
              <SellerValuePanel estimate={estimate} onApply={applyIllustrativeMidpoint} listingData={listingData}/>
              <div className="mt-6 rounded-[2rem] border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-slate-950">Next: understand the sales shaping your price</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">Review nearby sales first, then use the net calculator to understand how pricing, taxes, payoff, and selling costs affect your walk-away number.</p>
                  </div>
                  <a href="#recent-sales" className="shrink-0 rounded-2xl bg-blue-700 px-5 py-3.5 text-center text-sm font-bold text-white shadow-sm transition hover:bg-blue-800">View Nearby Sales</a>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>


        <AnimatePresence>
          {selectedHome && !isAnalyzing && (
            <RecentNearbySales nearbySales={nearbySales} selectedHome={selectedHome} unavailable={listingData.closedError} excluded={closedResults.excluded} missingPrice={closedResults.missingPrice} allCount={allNearbySales.length} filterSummary={filterLabels(filters,profile).join(" · ")} />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {/* Advanced analytics disabled until verified data is available. */}
        </AnimatePresence>

        <AnimatePresence>
          {/* Advanced analytics disabled until verified data is available. */}
        </AnimatePresence>

        <AnimatePresence>
          {showLead && !fullReportUnlocked && (
            <motion.section
              id="lead"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              className="mx-auto max-w-3xl px-4 pb-14 sm:px-6 lg:px-8"
            >
              <LeadPanel
                showLead={showLead}
                setShowLead={setShowLead}
                submitted={submitted}
                setSubmitted={setSubmitted}
                form={form}
                setForm={setForm}
                submitLead={submitLead}
                selectedHome={selectedHome}
                onViewReport={() => setShowReport(true)}
                deliveryStatus={deliveryStatus}
                deliveryMessage={deliveryMessage}
              />
            </motion.section>
          )}
        </AnimatePresence>

            <AnimatePresence>
              {selectedHome && !isAnalyzing && (
                <CompetingListingsSnapshot competingListings={competingListings} selectedHome={selectedHome} unavailable={listingData.activeError} excluded={activeResults.excluded} missingPrice={activeResults.missingPrice} allCount={allCompetingListings.length} filterSummary={filterLabels({...filters,days:""},profile).join(" · ")} />
              )}
            </AnimatePresence>

            <AnimatePresence>
              {/* Advanced analytics disabled until verified data is available. */}
            </AnimatePresence>

            <AnimatePresence>
              {/* Advanced analytics disabled until verified data is available. */}
            </AnimatePresence>

            <AnimatePresence>
              {/* Advanced analytics disabled until verified data is available. */}
            </AnimatePresence>
        {selectedHome&&!isAnalyzing&&<SellerMarketAnalytics sample={sample} selectedHome={selectedHome} listingData={listingData}/>}
        <section id="net" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Seller financial planning</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Seller Net Proceeds Calculator</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Estimate your proceeds, understand Washington REET, and preview your selling costs in seconds.</p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_.85fr] lg:items-start">
            <div className="space-y-5">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-slate-950">Sale Details & Expenses</h3>
                    <p className="mt-1 text-sm text-slate-500">Adjust the values below to instantly update your proceeds.</p>
                  </div>
                  <div className="hidden rounded-2xl bg-blue-50 p-3 text-blue-700 sm:block">
                    <Calculator size={22} />
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <SliderInput label="Estimated Sale Price" value={calc.value} min={200000} max={4000000} step={25000} onChange={(v) => updateCalc("value", v)} />
                  <SliderInput label="Mortgage Payoff" value={calc.mortgage} min={0} max={4000000} step={10000} onChange={(v) => updateCalc("mortgage", v)} />
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-slate-600">Real Estate Commission</p>
                        <p className="mt-1 text-xs text-slate-300">Default set to 5.0%</p>
                      </div>
                      <div className="rounded-2xl bg-white px-4 py-2 text-lg font-bold text-slate-950 shadow-sm">
                        {calc.commissionRate.toFixed(1)}%
                      </div>
                    </div>
                    <input type="range" min={3} max={6} step={0.1} value={calc.commissionRate} onChange={(e) => updateCalc("commissionRate", e.target.value)} className="mt-5 w-full accent-blue-700" />
                    <div className="mt-2 flex items-center justify-between text-xs font-medium text-slate-400">
                      <span>3%</span>
                      <span>6%</span>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-blue-100 bg-blue-50 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-slate-700">Washington REET Tax</p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">Graduated state tax plus assumed local transfer tax.</p>
                        <label className="mt-3 block text-xs font-semibold text-slate-700">Expected closing schedule
                          <select aria-label="REET closing schedule" value={calc.reetYear} onChange={e=>updateCalc("reetYear",e.target.value)} className="mt-1 block w-full rounded-lg border border-blue-200 bg-white px-2 py-2 text-sm">
                            <option value={2026}>Through Dec. 2026</option><option value={2027}>Jan. 2027 onward*</option>
                          </select>
                        </label>
                        <p className="mt-2 text-xs leading-5 text-slate-500">*Verify rates and local tax for the closing date.</p>
                        <button onClick={() => setShowReetBreakdown((v) => !v)} className="mt-5 flex w-full items-center justify-between border-t border-blue-100 pt-4 text-sm font-semibold text-blue-700 transition hover:text-blue-900">
                          <span>{showReetBreakdown ? "Hide tax breakdown" : "View tax breakdown"}</span><span className={`transition ${showReetBreakdown ? "rotate-180" : ""}`}>⌄</span>
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-slate-950">{formatCurrency(totals.excise)}</p>
                        <p className="mt-1 text-xs font-semibold text-blue-700">Total effective {totals.effectiveExciseRate.toFixed(2)}%</p>
                      </div>
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {showReetBreakdown && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <div className="mt-5 rounded-3xl border border-blue-100 bg-blue-50/60 p-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-0.5 rounded-full bg-blue-700 p-2 text-white">
                            <ShieldCheck size={16} />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-950">Washington REET Tax Breakdown</p>
                            <p className="mt-1 text-sm leading-6 text-slate-600">Each portion of the sale price is taxed at its graduated rate using the selected closing schedule. Local tax is an estimate, not a verified jurisdiction rate.</p>
                            <p className={`mt-2 text-xs font-semibold ${reetTestsPassed ? "text-emerald-700" : "text-red-600"}`}>REET calculator check: {reetTestsPassed ? "passed" : "review needed"}</p>
                          </div>
                        </div>

                        <div className="mt-5 grid gap-3 sm:grid-cols-3">
                          <div className="rounded-2xl bg-white p-4 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">WA REET</p>
                            <p className="mt-1 text-xl font-bold text-slate-950">{formatCurrency(totals.stateReet)}</p>
                          </div>
                          <div className="rounded-2xl bg-white p-4 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Local Tax</p>
                            <p className="mt-1 text-xl font-bold text-slate-950">{formatCurrency(totals.localTransferTax)}</p>
                          </div>
                          <div className="rounded-2xl bg-white p-4 shadow-sm">
                            <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Total Tax</p>
                            <p className="mt-1 text-xl font-bold text-blue-700">{formatCurrency(totals.excise)}</p>
                          </div>
                        </div>

                        <div className="mt-4 rounded-2xl bg-white p-4 text-sm text-slate-600 shadow-sm">
                          <div className="flex items-center justify-between gap-4">
                            <span>{localTax.label}</span>
                            <span className="font-bold text-slate-950">{(localTax.rate * 100).toFixed(2)}%</span>
                          </div>
                        </div>

                        <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                          <div className="grid grid-cols-4 border-b border-slate-100 bg-slate-50 px-4 py-3 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                            <div>Tier</div>
                            <div>Portion</div>
                            <div>Rate</div>
                            <div className="text-right">Tax</div>
                          </div>
                          {reetBreakdown.map((row) => (
                            <div key={row.shortLabel} className={`grid grid-cols-4 border-b border-slate-100 px-4 py-3 text-sm last:border-0 ${row.active ? "bg-blue-50 text-slate-950" : "text-slate-500"}`}>
                              <div className="font-medium">{row.shortLabel}</div>
                              <div>{formatCurrency(row.portion)}</div>
                              <div>{(row.rate * 100).toFixed(2)}%</div>
                              <div className="text-right font-semibold text-slate-950">{formatCurrency(row.tax)}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-5 rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-slate-600">Title & Escrow Estimate</p>
                      <p className="mt-1 text-xs text-slate-300">Estimated closing and escrow fees.</p>
                    </div>
                    <div className="w-36 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                      <input value={formatCurrency(calc.titleEscrowFee)} onChange={(e) => updateCalc("titleEscrowFee", e.target.value)} className="w-full bg-transparent text-right text-sm font-bold text-slate-950 outline-none" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue-700">Buyer Payment Snapshot</p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">Estimated buyer payment</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">Shows what a buyer’s estimated payment could look like at this price point using a conventional loan estimate.</p>
                  </div>
                  <div className="rounded-2xl bg-blue-50 p-3 text-blue-700">
                    <Calculator size={22} />
                  </div>
                </div>

                <div className="mt-6 rounded-3xl border border-blue-100 bg-blue-50/50 p-5">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-600">Estimated Monthly Payment</p>
                      <p className="mt-1 text-3xl font-bold text-slate-950">
                        {formatCurrency(buyerPaymentEstimate.total)}
                        <span className="ml-1 text-base font-medium text-slate-500">/mo</span>
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Interest Rate</p>
                      <p className="mt-1 text-lg font-bold text-blue-700">{buyerPaymentEstimate.interestRate.toFixed(2)}%</p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Loan Amount</p>
                      <p className="mt-2 text-lg font-bold text-slate-950">{formatCurrency(buyerPaymentEstimate.loanAmount)}</p>
                    </div>
                    <div className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Down Payment</p>
                      <p className="mt-2 text-lg font-bold text-slate-950">{buyerPaymentEstimate.downPaymentPercent}%</p>
                    </div>
                    <div className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Principal & Interest</p>
                      <p className="mt-2 text-lg font-bold text-slate-950">{formatCurrency(buyerPaymentEstimate.principalAndInterest)}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-white px-4 py-4 text-sm shadow-sm">
                    <span className="text-slate-600">Includes estimated taxes and insurance.</span>
                    <span className="font-bold text-slate-950">
                      Taxes/Ins: {formatCurrency(buyerPaymentEstimate.monthlyTaxes + buyerPaymentEstimate.monthlyInsurance)}/mo
                    </span>
                  </div>
                </div>
              </div>

            </div>

            <div className="space-y-5 lg:sticky lg:top-24">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600">
                    <DollarSign size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Your Estimated Proceeds</p>
                    <p className="text-3xl font-bold text-emerald-600">{formatCurrency(totals.net)}</p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <SummaryRow label="Estimated Sale Price" value={formatCurrency(calc.value)} />
                  <SummaryRow label={`Real Estate Commission (${calc.commissionRate.toFixed(1)}%)`} value={`-${formatCurrency(totals.commission)}`} negative />
                  <SummaryRow label="WA REET + Local Tax" value={`-${formatCurrency(totals.excise)}`} negative />
                  <SummaryRow label="Title & Escrow Fees" value={`-${formatCurrency(calc.titleEscrowFee)}`} negative />
                  <SummaryRow label="Mortgage Payoff" value={`-${formatCurrency(calc.mortgage)}`} negative />
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-500">Effective Net Rate</p>
                      <p className="mt-1 text-xs text-slate-500">Percent of sale price retained after estimated costs.</p>
                    </div>
                    <p className="text-2xl font-bold text-slate-950">{calc.value > 0 ? ((totals.net / calc.value) * 100).toFixed(1) : "0.0"}%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        <SellerStrategyReportCTA onRequestReport={requestReport} />

        <AnimatePresence>
          {showLead && (
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              className="mx-auto max-w-3xl px-4 pb-14 sm:px-6 lg:px-8"
            >
              <LeadPanel
                showLead={showLead}
                setShowLead={setShowLead}
                submitted={submitted}
                setSubmitted={setSubmitted}
                form={form}
                setForm={setForm}
                submitLead={submitLead}
                selectedHome={selectedHome}
                onViewReport={() => setShowReport(true)}
                deliveryStatus={deliveryStatus}
                deliveryMessage={deliveryMessage}
              />
            </motion.section>
          )}
        </AnimatePresence>


        <section id="resources" className="bg-slate-50/70 px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Seller education hub</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Seller guides built for real decisions</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">Explore seller costs, pricing strategy, timing, taxes, and net proceeds with Washington-focused seller tools and guides.</p>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {sellerResources.map((resource) => (
                <button
                  key={resource.href}
                  type="button"
                  onClick={() => setActivePagePath(resource.href)}
                  className="group rounded-[1.8rem] border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                    <TrendingUp size={24} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-950 group-hover:text-blue-700">
                    {resource.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {resource.description}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-700">
                    {resource.cta}
                    <span>→</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="mx-auto max-w-6xl px-4 py-14 pb-24 sm:px-6 lg:px-8">
          <div className="rounded-[2.5rem] border border-slate-200 bg-gradient-to-b from-slate-50 to-white p-6 shadow-sm sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr] lg:items-start">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">About Seller Insight</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                  Built by a local broker focused on seller strategy.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600">
                  Seller Insight was created by Joe Leslie to help homeowners better understand pricing, timing, taxes, and estimated net proceeds before selling.
                </p>

                <div className="mt-6 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <img
                    src={HEADSHOT_SRC}
                    alt="Joe Leslie"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="h-16 w-16 rounded-2xl object-cover shadow-sm"
                  />
                  <div>
                    <p className="text-lg font-bold text-slate-950">Joe Leslie</p>
                    <p className="text-sm text-slate-500">{ADVISOR_TITLE} • {BROKERAGE_NAME}</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <Metric value="130+" label="Homes Sold" />
                  <Metric value="$70M+" label="Sales Volume" />
                  <Metric value="500+" label="Transactions" />
                  <Metric value="Seattle Native" label="Local Expertise" />
                </div>
              </div>

              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-3">
                    {["Zillow", "RealSatisfied"].map((source) => (
                      <button
                        key={source}
                        type="button"
                        onClick={() => setReviewSource(source)}
                        className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] shadow-sm transition ${
                          reviewSource === source
                            ? "border-blue-700 bg-blue-700 text-white"
                            : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-700"
                        }`}
                      >
                        {source}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {displayedReviews.slice(0, 2).map((review) => (
                    <div key={`${review.source}-${review.name}`} className="rounded-[1.8rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-1 text-amber-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={15} fill="currentColor" />
                          ))}
                        </div>

                        <span className="rounded-full bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                          {review.source}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-7 text-slate-700">
                        “{review.quote}”
                      </p>

                      <div className="mt-5 border-t border-slate-100 pt-4">
                        <p className="text-sm font-bold text-slate-950">{review.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{review.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      <Footer onNavigate={setActivePagePath} />
      </main>

      {showReport&&selectedHome&&<SellerDemoReportModal selectedHome={selectedHome} profile={profile} filters={filters} estimate={estimate} sample={sample} calc={calc} totals={totals} localTax={localTax} nearbySales={nearbySales} competingListings={competingListings} listingData={listingData} onClose={closeReport}/>}

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-10px_30px_rgba(15,23,42,0.12)] backdrop-blur md:hidden print:hidden">
        <div className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-2xl bg-slate-950 px-4 py-3 text-white shadow-xl shadow-slate-300">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-300">Seller Insight Score™</p>
            <div className="mt-1 flex items-end gap-3">
              <p className="text-xl font-bold text-emerald-400">Unavailable</p>
              <p className="pb-0.5 text-xs font-semibold text-slate-300">Net: {formatCurrency(totals.net)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={requestReport}
            className="rounded-xl bg-blue-600 px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-blue-500"
          >
            Get Report
          </button>
        </div>
      </div>    </div>
  );
}



function FullReportGate({ selectedHome, onRequestReport }) {
  const lockedItems = [
    "Competing listings",
    "Pricing position analyzer",
    "Market timing forecast",
    "Seller action plan",
    "Net proceeds calculator",
    "Downloadable strategy report",
  ];

  return (
    <section id="unlock-report" className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-[2.5rem] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-slate-50 shadow-xl shadow-blue-100/60">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_.95fr] lg:items-stretch">
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700 shadow-sm">
                <LockKeyhole size={15} /> Full seller report locked
              </div>

              <h2 className="mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Unlock your full Seller Strategy Report.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                Your preview is ready for {selectedHome?.address || "the selected property"}. Get the full report with pricing strategy, active competition, market timing, action plan, and proceeds analysis.
              </p>

              <button
                type="button"
                onClick={onRequestReport}
                className="mt-7 inline-flex w-full items-center justify-center rounded-2xl bg-blue-700 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-800 sm:w-auto"
              >
                Get My Seller Strategy Report
              </button>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                No obligation. Your information is used only to prepare and send your seller strategy report.
              </p>
            </div>

            <div className="border-t border-blue-100 bg-white/70 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">
                What unlocks next
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {lockedItems.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700 shadow-sm">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={18} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[1.6rem] border border-slate-200 bg-slate-950 p-5 text-white">
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 shrink-0 text-blue-200" size={22} />
                  <p className="text-sm leading-6 text-slate-200">
                    This keeps the site helpful first, then converts serious sellers after they have seen meaningful value.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SellerStrategyReportCTA({ onRequestReport }) {
  const includedItems = [
    "Illustrative value range, when eligible",
    "Net proceeds estimate",
    "Recent nearby sales",
    "Local market sample",
    "Competing listings",
    "Seller action plan",
    "Print or save as PDF",
  ];

  return (
    <section id="seller-report" className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-[2.5rem] border border-slate-200 bg-slate-950 shadow-xl shadow-slate-200">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_.95fr]">
            <div className="p-6 text-white sm:p-8 lg:p-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-100">
                <Sparkles size={15} /> Custom seller strategy
              </div>

              <h2 className="mt-5 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Get your personalized seller strategy report.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Bring your property details, comparable-sale sample, proceeds assumptions and seller action plan together in a printable report. Demo values are illustrations, not live valuations.
              </p>

              <button
                type="button"
                onClick={onRequestReport}
                className="mt-7 inline-flex w-full items-center justify-center rounded-2xl bg-blue-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-500 sm:w-auto"
              >
                Get My Seller Strategy Report
              </button>

              <p className="mt-4 text-xs leading-5 text-slate-400">
                No obligation. Built for sellers who want strategy before they list.
              </p>
            </div>

            <div className="border-t border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-200">
                Included in your report
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {includedItems.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 text-sm leading-6 text-slate-100">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-300" size={18} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[1.6rem] border border-blue-300/20 bg-blue-400/10 p-5">
                <div className="flex items-start gap-3">
                  <ClipboardList className="mt-0.5 shrink-0 text-blue-200" size={22} />
                  <p className="text-sm leading-6 text-blue-50">
                    Designed to help you compare pricing scenarios, buyer demand, and likely negotiation pressure before deciding when and how to list.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SellerContentPage({ page, onBack, onNavigate }) {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button type="button" onClick={onBack} className="flex items-center gap-3 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <Home size={22} />
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight text-slate-950">Seller Insight</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-700">Seller intelligence platform</p>
            </div>
          </button>

          <button type="button" onClick={onBack} className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800">
            Open Seller Calculator
          </button>
        </div>
      </header>

      <section className="border-b border-slate-100 bg-gradient-to-b from-blue-50 to-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">{page.eyebrow}</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            {page.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            {page.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={onBack} className="rounded-2xl bg-blue-700 px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800">
              Estimate My Net Proceeds
            </button>
            <button type="button" onClick={onBack} className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-950 shadow-sm transition hover:border-blue-200 hover:text-blue-700">
              Request Seller Report
            </button>
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <div className="space-y-6">
            {page.sections.map((section) => (
              <div key={section.heading} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
                <h2 className="text-2xl font-bold tracking-tight text-slate-950">{section.heading}</h2>
                <p className="mt-4 text-base leading-8 text-slate-600">{section.text}</p>
                {section.bullets && (
                  <div className="mt-5 grid gap-3">
                    {section.bullets.map((bullet) => (
                      <div key={bullet} className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                        <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={17} />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-7 text-white shadow-xl">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-200">Seller planning tools</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight">Understand your numbers before you sell.</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">Estimate your proceeds, understand Washington REET, preview buyer demand, and request a custom seller strategy report.</p>

              <div className="mt-6 space-y-3">
                <button type="button" onClick={onBack} className="block w-full rounded-2xl bg-blue-600 px-5 py-4 text-center text-sm font-bold text-white transition hover:bg-blue-500">
                  Open Net Proceeds Calculator
                </button>
                <button type="button" onClick={onBack} className="block w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center text-sm font-bold text-white transition hover:bg-white/10">
                  Start With Your Address
                </button>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold tracking-tight text-slate-950">Popular seller topics</h3>
              <div className="mt-5 space-y-3">
                {sellerResources.slice(0, 5).map((resource) => (
                  <button
                    key={resource.href}
                    type="button"
                    onClick={() => onNavigate(resource.href)}
                    className="flex w-full items-center justify-between rounded-2xl border border-slate-100 px-4 py-4 text-left text-sm font-semibold text-slate-700 transition hover:border-blue-100 hover:bg-blue-50 hover:text-blue-700"
                  >
                    <span>{resource.title}</span>
                    <span>→</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer onNavigate={onNavigate} compact />
    </div>
  );
}

function Footer({ onNavigate, compact = false }) {
  const footerLinks = [
    { label: "Seller Calculator", href: "#net" },
    { label: "Seller Guides", href: "#resources" },
    { label: "Reviews", href: "#reviews" },
  ];

  return (
    <footer className="bg-slate-950 px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300">
                <Home size={22} />
              </div>
              <div>
                <p className="text-xl font-bold tracking-tight">Seller Insight</p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">Seller intelligence platform</p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
              Helping homeowners understand pricing, timing, taxes, and estimated net proceeds before they sell.
            </p>

            <p className="mt-5 text-sm font-semibold text-slate-200">
              Powered by {ADVISOR_NAME} • {ADVISOR_TITLE} • Brokered by {BROKERAGE_NAME}
            </p>

            <div className="mt-5 flex items-center gap-4">
              <img
                src={EXP_LOGO_SRC}
                alt="eXp Realty"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="h-7 w-auto opacity-90"
              />
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-slate-300">Platform</p>
            <div className="mt-5 grid gap-3 text-sm text-slate-300">
              {footerLinks.map((link) => (
                <a key={link.label} href={link.href} className="transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-slate-300">Seller Resources</p>
            <div className="mt-5 grid gap-3 text-sm text-slate-300">
              {sellerResources.slice(0, 4).map((resource) => (
                <button
                  key={resource.href}
                  type="button"
                  onClick={() => onNavigate?.(resource.href)}
                  className="text-left transition hover:text-white"
                >
                  {resource.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <div className="grid gap-4 text-xs leading-6 text-slate-300">
            <p>
              All estimates are for informational planning purposes only and should be independently verified. Values, taxes, fees, commissions, and market conditions may change. Seller Insight is not a commitment to list, lend, or provide legal, tax, or financial advice.
            </p>
            <p>{IDX_DISCLOSURE}</p>
            <p>
              DMCA notices may be sent to {DMCA_EMAIL}. Copyright concerns related to MLS GRID content must be reviewed promptly and, when applicable, reported to MLS GRID.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-300">
            <span>© {new Date().getFullYear()} Seller Insight</span>
            <a href="#site-privacy" className="underline hover:text-white">Privacy Policy</a>
            <a href="#site-terms" className="underline hover:text-white">Terms</a>
            <span>Fair Housing</span>
            <span>DMCA</span>
            <span>IDX Data Terms</span>
          </div>
          <div className="mt-5 grid gap-4 text-xs leading-6 text-slate-300">
            <details id="site-privacy" className="scroll-mt-24 rounded-xl border border-white/10 p-4">
              <summary className="cursor-pointer font-semibold text-white">Privacy Policy</summary>
              <p className="mt-2">When enabled, address text is sent to Google Maps to suggest addresses. Google's <a className="underline" href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Privacy Policy</a> applies to that service. Selecting an address or submitting a ZIP requests listing information from the website's listing-data integration. If you choose to find an approximate location, the entered address is sent to the U.S. Census Geocoder. The proceeds calculator is a planning tool; its financial inputs are not included in personal review requests.</p>
              <p className="mt-2">If you voluntarily request a personal market review, the contact details, selected address and timing information you submit are delivered via Formspree to the seller advisor for follow-up. See <a className="underline" href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noreferrer">Formspree's privacy policy</a>. Website hosting and service providers may process technical request information to operate and protect the service.</p>
            </details>
            <details id="site-terms" className="scroll-mt-24 rounded-xl border border-white/10 p-4">
              <summary className="cursor-pointer font-semibold text-white">Terms of Use</summary>
              <p className="mt-2">Use this site for personal seller planning. Listing and market data displayed in demo mode are illustrative, not a verified valuation or a live market report. Confirm property facts, estimates and taxes with qualified professionals. Use of Google Maps address suggestions is also subject to the <a className="underline" href="https://www.google.com/help/terms_maps/" target="_blank" rel="noreferrer">Google Maps/Google Earth Additional Terms of Service</a> and <a className="underline" href="https://policies.google.com/terms" target="_blank" rel="noreferrer">Google Terms of Service</a>.</p>
            </details>
          </div>
        </div>
      </div>
    </footer>
  );
}



function SellerListingPhoto({ photo, address, closed }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
      {photo && !failed ? (
        <img src={photo} alt={`Listing photo of ${address}`} loading="lazy" decoding="async"
          onError={() => setFailed(true)} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-500">
          <Home size={34} strokeWidth={1.5} aria-hidden="true" />
          <span className="text-xs font-medium">Photo unavailable</span>
        </div>
      )}
      <span className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold shadow-sm ${closed ? "bg-white text-emerald-800" : "bg-white text-blue-800"}`}>
        {closed ? "Sold" : "Active"}
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-white">Demo</span>
    </div>
  );
}

function ListingMetric({ label, value, tone = "text-slate-950" }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-slate-100 py-2.5 last:border-0">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className={`text-right text-sm font-semibold tabular-nums ${tone}`}>{value}</dd>
    </div>
  );
}

function SellerListingCard({ listing, closed }) {
  const numberOrDash = (value) => value === null ? "—" : value.toLocaleString("en-US");
  const deltaTone = listing.difference > 0 ? "text-emerald-700" : listing.difference < 0 ? "text-amber-700" : "text-slate-700";
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[1.8rem] border border-slate-200 bg-white shadow-sm transition hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/40">
      <SellerListingPhoto key={`${listing.id}-${listing.photo || "none"}`} photo={listing.photo} address={listing.address} closed={closed} />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{closed ? "Sold price" : "List price"}</div>
        <p className="mt-1 text-3xl font-bold tracking-tight text-slate-950 tabular-nums">{formatCurrency(listing.price)}</p>
        <h3 className="mt-3 break-words text-lg font-semibold tracking-tight text-slate-950">{listing.address}</h3>
        {listing.location && <p className="mt-1 text-sm text-slate-600">{listing.location}</p>}
        {(listing.homeType||listing.distance!==null)&&<p className="mt-2 text-xs font-semibold text-slate-600">{[listing.homeType?homeTypeLabel(listing.homeType):null,listing.distance!==null?`${listing.distance.toFixed(2)} mi (straight-line)`:null].filter(Boolean).join(" · ")}</p>}
        <div className="mt-5 grid grid-cols-3 divide-x divide-slate-200 rounded-2xl bg-slate-50 py-3 text-center">
          <div><p className="text-base font-bold text-slate-950">{numberOrDash(listing.beds)}</p><p className="text-xs text-slate-500">Beds</p></div>
          <div><p className="text-base font-bold text-slate-950">{numberOrDash(listing.baths)}</p><p className="text-xs text-slate-500">Baths</p></div>
          <div><p className="text-base font-bold text-slate-950">{numberOrDash(listing.sqft)}</p><p className="text-xs text-slate-500">Sq ft</p></div>
        </div>
        <dl className="mt-3">
          {closed && <ListingMetric label="Sold date" value={listingDateLabel(listing.closeDate)} />}
          <ListingMetric label={closed ? "Sold price / sq ft" : "List price / sq ft"} value={listing.pricePerSqft === null ? "Unavailable" : formatCurrency(listing.pricePerSqft)} />
          <ListingMetric label={closed ? "Days on market" : "Days active"} value={listing.daysOnMarket === null ? "Unavailable" : `${listing.daysOnMarket} days`} />
          {closed && <ListingMetric label="Reported list price" value={listing.listPrice === null ? "Unavailable" : formatCurrency(listing.listPrice)} />}
          {closed && <ListingMetric label="Sale vs. list" value={listing.delta} tone={deltaTone} />}
        </dl>
        <div className="mt-auto border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">
          <p>{listing.courtesy ? `Listing courtesy of ${listing.courtesy}` : "Listing brokerage not provided"}</p>
          <p className="mt-1">Source: NWMLS demo via SimplyRETS{listing.listingId ? ` · MLS #${listing.listingId}` : ""}</p>
          {listingDateMillis(listing.updatedDate) !== null && <p>Record updated {listingDateLabel(listing.updatedDate)}</p>}
        </div>
      </div>
    </article>
  );
}

function ListingEmptyState({ closed, zip, unavailable, excluded, missingPrice }) {
  const title = unavailable ? "Listing feed temporarily unavailable"
    : excluded ? `No other ${closed ? "closed sales" : "active listings"} to display`
    : missingPrice ? "No listings with a reported price to display"
    : `No ${closed ? "closed sales" : "active listings"} returned for this ZIP`;
  return (
    <div role="status" className="mt-7 rounded-[1.8rem] border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <div className="shrink-0 rounded-2xl bg-blue-50 p-3 text-blue-700">{unavailable ? <ShieldCheck size={22} /> : <MapPin size={22} />}</div>
        <div className="min-w-0">
          <h3 className="text-lg font-semibold tracking-tight text-slate-950">{title}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            {unavailable ? "We couldn't retrieve this part of the demo feed. Try submitting the address again in a moment." :
              excluded ? `An exact match to your entered property was excluded. The available demo records for ZIP ${zip} do not include another priced listing of this type.` :
              missingPrice ? "The demo feed returned records, but their required prices are missing. We won't show an invented price." :
              `The NWMLS demo dataset has limited coverage. No matching records were returned for ZIP ${zip}; this does not mean there are no sales or listings in your area.`}
          </p>
          <a href="#net" className="mt-4 inline-flex rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-800 hover:bg-blue-100">Use the net proceeds calculator</a>
        </div>
      </div>
    </div>
  );
}

function SellerListingSection({ closed, listings, selectedHome, unavailable, excluded = 0, missingPrice = 0, allCount = 0, filterSummary = "" }) {
  const [expanded,setExpanded]=useState(false);
  const displayed=expanded?listings:listings.slice(0,3);
  return (
    <section id={closed ? "recent-sales" : "competing-listings"} className="scroll-mt-20 bg-slate-50/70 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{closed ? "Recent Nearby Sales" : "Competing Listings"}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {closed ? "Comparable sales help sellers understand buyer demand, pricing pressure, and realistic market positioning."
              : "Active listings help sellers understand the alternatives buyers may consider, and plan pricing, preparation, and presentation."}
          </p>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-xs font-bold text-blue-800"><MapPin size={14} /> ZIP {selectedHome?.zip}</span>
          <span>NWMLS demo via SimplyRETS · ZIP sample{!unavailable && listings.length > 0 ? ` · Showing ${displayed.length} of ${listings.length} matching records (${allCount} priced returned)` : ""}</span>
        </div>
        {filterSummary&&<p className="mt-3 text-xs leading-5 text-slate-600">Applied filters: {filterSummary}</p>}
        {listings.length ? (
          <>
            <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {displayed.map((listing, index) => <SellerListingCard key={`${listing.id}-${index}`} listing={listing} closed={closed} />)}
            </div>
            {listings.length>3&&<button type="button" onClick={()=>setExpanded(v=>!v)} className="mt-5 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-700">{expanded?"Show fewer":`Show all ${listings.length} matching records`}</button>}
            {(excluded > 0 || missingPrice > 0) && (
              <p className="mt-3 text-xs leading-5 text-slate-500">
                {excluded > 0 ? `${excluded} matching subject-property record${excluded === 1 ? "" : "s"} excluded. ` : ""}
                {missingPrice > 0 ? `${missingPrice} record${missingPrice === 1 ? "" : "s"} omitted because a price was not provided.` : ""}
              </p>
            )}
            <div className="mt-6 flex items-start gap-3 rounded-[1.6rem] border border-blue-100 bg-blue-50/60 p-5">
              <ShieldCheck className="mt-0.5 shrink-0 text-blue-700" size={19} />
              <p className="text-sm leading-6 text-slate-700">
                These are demo records in the same ZIP, not verified comparable properties or a live market report. A property-specific comparison requires location, home type, size, condition, and current market data.
              </p>
            </div>
          </>
        ) : !unavailable&&allCount>0&&filterSummary?<div className="mt-7 rounded-2xl border border-slate-200 bg-white p-6"><h3 className="text-lg font-bold">No records match these filters</h3><p className="mt-2 text-sm text-slate-600">{allCount} priced ZIP records were returned, but none pass your selected filters or have all required fields.</p><a href="#comparison-filters" className="mt-4 inline-flex rounded-xl bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-700">Adjust comparison filters</a></div>:<ListingEmptyState closed={closed} zip={selectedHome?.zip} unavailable={unavailable} excluded={excluded} missingPrice={missingPrice} />}
      </div>
    </section>
  );
}

function RecentNearbySales({ nearbySales = [], selectedHome, unavailable, excluded, missingPrice, allCount, filterSummary }) {
  return <SellerListingSection closed listings={nearbySales} selectedHome={selectedHome} unavailable={unavailable} excluded={excluded} missingPrice={missingPrice} allCount={allCount} filterSummary={filterSummary} />;
}


const sellerFieldClass = "mt-2 block w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-950 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100 disabled:text-slate-400";

function SellerPropertyFilters({selectedHome, profile, setProfile, filters, setFilters, locate, geoStatus, geoMessage, closedCount, activeCount, allClosed, allActive, estimate}) {
  const p=subjectNumbers(profile), labels=filterLabels(filters,profile);
  const change=(key,value)=>setProfile(prev=>({...prev,[key]:value}));
  const changeFilter=(key,value)=>setFilters(prev=>({...prev,[key]:value}));
  const reset=()=>setFilters({...DEFAULT_FILTERS});
  const matchHome=()=>setFilters({beds:p.beds===null?"":"1",baths:p.baths===null?"":"1",size:p.sqft===null?"":"25",radius:p.coordinates?"2":"",days:"180",sameType:!!p.homeType});
  const field=(label,key,step,min,max)=>(
    <label className="block min-w-0 text-sm font-semibold text-slate-700">{label}
      <input aria-label={label} type="number" step={step} min={min} max={max} inputMode="decimal" value={profile[key]} onChange={e=>change(key,e.target.value)} placeholder="Enter value" className={sellerFieldClass}/>
    </label>
  );
  const selection=(label,key,options,disabled=false)=>(
    <label className="block min-w-0 text-sm font-semibold text-slate-700">{label}
      <select aria-label={label} className={sellerFieldClass} value={disabled?"":filters[key]} disabled={disabled} onChange={e=>changeFilter(key,e.target.value)}>
        <option value="">Any</option>{options.map(([value,text])=><option key={value} value={value}>{text}</option>)}
      </select>
    </label>
  );
  return (
    <div id="comparison-filters" className="mt-6 scroll-mt-24 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div><h3 className="text-xl font-bold tracking-tight text-slate-950">Refine your property comparisons</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">Tell us about your home, then narrow the returned ZIP records by similarity. Details may be edited at any time.</p></div>
        <button type="button" onClick={matchHome} className="shrink-0 rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white hover:bg-blue-800">Match my home</button>
      </div>
      {profile.matchedRecord&&<p className="mt-4 rounded-xl bg-blue-50 p-3 text-xs leading-5 text-blue-900">Some details were prefilled from an exact address match in the NWMLS demo feed. Review and correct them before comparing.</p>}
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {field("Bedrooms","beds",1,0,30)}
        {field("Bathrooms","baths",0.5,0,30)}
        {field("Living area (sq ft)","sqft",1,1,100000)}
        <label className="block min-w-0 text-sm font-semibold text-slate-700">Home type
          <select aria-label="Home type" value={profile.homeType} onChange={e=>change("homeType",e.target.value)} className={sellerFieldClass}>
            <option value="">Select type</option>{HOME_TYPES.map(([key,label])=><option key={key} value={key}>{label}</option>)}
          </select>
        </label>
      </div>
      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0"><p className="flex items-center gap-2 text-sm font-bold text-slate-950"><MapPin size={17} className="text-blue-700"/> Property location</p>
          <p className="mt-1 text-xs leading-5 text-slate-600">{profile.coordinates?`Location available · ${profile.locationSource}${profile.matchedAddress?` · ${profile.matchedAddress}`:""}`:"Optional: locate the entered street address to unlock distance filtering."}</p></div>
          {!profile.coordinates&&<button type="button" disabled={geoStatus==="loading"||!subjectAddressProvided(selectedHome.address)} onClick={locate} className="shrink-0 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-bold text-blue-700 disabled:opacity-50">{geoStatus==="loading"?"Finding location…":"Find approximate location"}</button>}
        </div>
        {!profile.coordinates&&<p className="mt-2 text-xs leading-5 text-slate-500">The optional lookup sends the entered street address to the U.S. Census Geocoder. Results are approximate, not parcel verification.</p>}
        {geoMessage&&<p role="status" className="mt-2 text-sm text-slate-700">{geoMessage}</p>}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {selection("Bedroom difference","beds",[["0","Exact"],["1","±1 bedroom"],["2","±2 bedrooms"]],p.beds===null)}
        {selection("Bathroom difference","baths",[["0","Exact"],["1","±1 bathroom"],["2","±2 bathrooms"]],p.baths===null)}
        {selection("Size difference","size",[["15","±15%"],["25","±25%"],["40","±40%"]],p.sqft===null)}
        {selection("Distance","radius",[["1","1 mile"],["2","2 miles"],["5","5 miles"],["10","10 miles"]],!p.coordinates)}
        {selection("Sold within","days",[["90","90 days"],["180","180 days"],["365","1 year"],["730","2 years"]])}
      </div>
      <label className="mt-4 flex items-start gap-2 text-sm font-semibold text-slate-700"><input type="checkbox" className="mt-1 accent-blue-700" checked={!!profile.homeType&&filters.sameType} disabled={!profile.homeType} onChange={e=>changeFilter("sameType",e.target.checked)}/> Same home type (records without a known type are excluded)</label>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="min-w-0"><p className="text-sm font-semibold text-slate-950">Showing {closedCount} of {allClosed} closed and {activeCount} of {allActive} active priced records returned.</p><p className="mt-1 text-xs leading-5 text-slate-500">{labels.length?labels.join(" · "):"No additional filters applied."} Distance is straight-line and limited to returned ZIP records. Missing fields do not pass an applied filter.</p></div>
        <button type="button" onClick={reset} className="text-sm font-bold text-blue-700 hover:underline">Reset filters</button>
      </div>
    </div>
  );
}

function SellerValuePanel({estimate, onApply, listingData}) {
  return (
    <div className="mt-6 rounded-[2rem] border border-blue-100 bg-blue-50/70 p-5 sm:p-7">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0"><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">Comparable-based illustration · demo</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">Illustrative property value range</h3>
          {estimate.ready?<><p className="mt-3 text-3xl font-bold tracking-tight text-blue-800 sm:text-4xl">{valueRangeText(estimate)}</p>
            <p className="mt-2 text-sm font-semibold text-slate-700">Illustrative midpoint {formatCurrency(estimate.midpoint)} · {estimate.count} distinct eligible sales used</p></>:<p className="mt-3 text-lg font-bold text-slate-950">Not enough information to estimate</p>}
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{estimate.reason} This is not a home valuation, formal CMA, or appraisal, and demo sales must not be used to set a listing price.</p>
        </div>
        {estimate.ready&&estimate.midpoint>=200000&&estimate.midpoint<=4000000&&<button type="button" onClick={onApply} className="shrink-0 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800">Use demo midpoint in calculator</button>}
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-500">Fixed eligibility: same known home type, within 2 miles and 180 days, within 25% of living area and one bedroom/bathroom. At least three distinct addresses required. Up to five closest size/distance matches; each price per sq ft is multiplied by subject living area. Range is the lowest/highest implied value, rounded outward to $5,000. No adjustment for condition, lot, features or concessions.</p>
      {estimate.ready&&<details className="mt-4 text-sm text-slate-700"><summary className="cursor-pointer font-bold text-blue-800">View {estimate.count} sales used in illustration</summary>
        <div className="mt-3 space-y-2">{estimate.comps.map(c=><div key={c.id} className="rounded-xl bg-white p-3"><div className="flex flex-wrap justify-between gap-2"><strong>{c.address}</strong><span>{formatCurrency(c.price)} · {formatCurrency(c.pricePerSqft)}/sq ft</span></div><p className="mt-1 text-xs text-slate-500">{listingDateLabel(c.closeDate)} · {c.distance.toFixed(2)} mi · {c.courtesy||"Listing brokerage unavailable"}</p></div>)}</div>
      </details>}
    </div>
  );
}

function SellerMarketAnalytics({sample, selectedHome, listingData}) {
  const metrics=[
    ["Closed demo properties",sample.soldCount===null?"Unavailable":String(sample.soldCount),"Distinct priced ZIP records"],
    ["Active demo properties",sample.activeCount===null?"Unavailable":String(sample.activeCount),"Distinct priced ZIP records"],
    ["Median sold price",metricCurrency(sample.medianSold.value),`${sample.medianSold.count} reported prices`],
    ["Median asking price",metricCurrency(sample.medianAsk.value),`${sample.medianAsk.count} reported prices`],
    ["Median sold price / sq ft",metricCurrency(sample.medianPpsf.value),`${sample.medianPpsf.count} sales with size`],
    ["Median days on market",sample.medianDom.value===null?"Unavailable":`${metricNumber(sample.medianDom.value)} days`,`${sample.medianDom.count} sales with reported days`],
    ["Average sale-to-list ratio",metricPercent(sample.saleToList.value),`${sample.saleToList.count} sales with both prices`],
    ["Closed within 180 days",listingData.closedError?"Unavailable":String(sample.recent180),"Distinct priced ZIP records with a recent date"]
  ];
  return (
    <section id="market-analytics" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Local Market Snapshot</h2>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">Calculated from the priced, distinct-property records the NWMLS demo feed returned for ZIP {selectedHome.zip}, before your optional filters. Not complete inventory, verified comparables or a live market report.</p>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">{metrics.map(([label,value,sub])=><div key={label} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><p className="text-xs font-semibold leading-5 text-slate-500">{label}</p><p className="mt-2 break-words text-xl font-bold text-slate-950 sm:text-2xl">{value}</p><p className="mt-2 text-xs leading-5 text-slate-500">{sub}</p></div>)}</div>
      <p className="mt-5 rounded-xl bg-slate-50 p-4 text-xs leading-6 text-slate-600">Up to 50 records per status are retrieved, and the exact subject listing is excluded. The source may contain few records or older sale dates. Each statistic uses only records with necessary data; a zero count is not a market-wide zero.{listingData.lastUpdate? ` Feed refresh reported by SimplyRETS: ${listingData.lastUpdate}.`:" Feed refresh timestamp not provided."} Buyer demand and timing scores remain unavailable.</p>
    </section>
  );
}


function BuyerDemandSnapshot({ market, selectedHome, timingScore }) {
  const demandStatus = market.demand === "High" ? "Strong Seller Market" : "Healthy Seller Market";
  const listSaleNumber = parseFloat(String(market.listSale || "0").replace("%", ""));
  const marketPressure =
    listSaleNumber >= 100
      ? "Homes are selling at or above asking, which can support stronger pricing confidence."
      : "Buyers are showing some pricing sensitivity, so positioning matters more.";
  const inventoryLabel = market.active <= 25 ? "Limited Inventory" : market.active <= 40 ? "Moderate Inventory" : "Active Competition";
  const speedLabel = market.dom <= 10 ? "Fast-moving market" : market.dom <= 17 ? "Steady buyer activity" : "Longer decision window";

  return (
    <section id="buyer-demand" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-[2.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">
              Buyer demand snapshot
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              How buyers are behaving right now
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Understand how quickly comparable homes are selling, how close buyers are paying to list price, and how much competition exists before you choose a pricing strategy.
            </p>

            <div className="mt-6 rounded-[1.8rem] border border-emerald-100 bg-emerald-50/70 p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-sm">
                  <TrendingUp size={23} />
                </div>
                <div>
                  <p className="text-lg font-bold text-slate-950">{demandStatus}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {selectedHome?.zip ? `Based on activity near ${selectedHome.zip}, ` : ""}
                    comparable homes are showing {speedLabel.toLowerCase()} with a {market.listSale} sale-to-list ratio.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              <DemandMetricCard
                label="Average Days on Market"
                value={`${market.dom} Days`}
                helper={speedLabel}
                icon={CalendarDays}
              />
              <DemandMetricCard
                label="Sale-to-List Ratio"
                value={market.listSale}
                helper={marketPressure}
                icon={BarChart3}
              />
              <DemandMetricCard
                label="Recent Sales"
                value={`${market.sold} Closed`}
                helper="Recent closings help define realistic pricing boundaries."
                icon={CheckCircle2}
              />
              <DemandMetricCard
                label="Inventory Level"
                value={`${market.active} Active`}
                helper={inventoryLabel}
                icon={Home}
              />
            </div>

            <div className="mt-5 rounded-[1.6rem] border border-blue-100 bg-blue-50/60 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
                    Seller timing score
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">
                    A higher score suggests stronger current seller positioning.
                  </p>
                </div>
                <div className="rounded-2xl bg-white px-5 py-4 text-center shadow-sm">
                  <p className="text-3xl font-bold text-blue-700">{timingScore}/100</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">Market timing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DemandMetricCard({ label, value, helper, icon: Icon }) {
  return (
    <div className="rounded-[1.6rem] border border-slate-200 bg-slate-50 p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-950">{value}</p>
        </div>
        <div className="rounded-2xl bg-white p-3 text-blue-700 shadow-sm">
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">{helper}</p>
    </div>
  );
}




function SellerOpportunityScore({ market, selectedHome, timingScore }) {
  const listSaleNumber = parseFloat(String(market.listSale || "0").replace("%", ""));
  const pricingPower = listSaleNumber >= 100 ? "Strong" : listSaleNumber >= 98 ? "Balanced" : "Price Sensitive";
  const inventoryPressure = market.active <= 25 ? "Low" : market.active <= 40 ? "Moderate" : "Elevated";
  const demandSignal = market.demand === "High" ? "High" : "Steady";
  const timingSignal = timingScore >= 90 ? "Favorable" : timingScore >= 82 ? "Good" : "Developing";
  const opportunityScore = Math.min(
    98,
    Math.max(
      62,
      Math.round(
        timingScore +
          (listSaleNumber >= 100 ? 3 : listSaleNumber >= 98 ? 1 : -3) +
          (market.active <= 25 ? 3 : market.active <= 40 ? 1 : -2) +
          (market.dom <= 10 ? 2 : market.dom <= 17 ? 0 : -3)
      )
    )
  );

  const factors = [
    {
      label: "Pricing Power",
      value: pricingPower,
      helper:
        listSaleNumber >= 100
          ? "Recent buyers are paying at or above list price."
          : "Buyers may be comparing value more carefully.",
      icon: DollarSign,
    },
    {
      label: "Buyer Demand",
      value: demandSignal,
      helper: `${market.sold} recent sales show active buyer movement.`,
      icon: TrendingUp,
    },
    {
      label: "Inventory Pressure",
      value: inventoryPressure,
      helper: `${market.active} active listings shape current competition.`,
      icon: Home,
    },
    {
      label: "Market Timing",
      value: timingSignal,
      helper: `${market.dom} average days on market near ${selectedHome?.zip || "this area"}.`,
      icon: CalendarDays,
    },
  ];

  return (
    <section id="opportunity-score" className="bg-slate-950 px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-300">
              Seller Insight Score™
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Your current seller position
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Seller Insight Score™ combines recent sales, buyer demand, active competition, pricing position, and market timing into one simple seller-readiness signal.
            </p>

            <div className="mt-6 rounded-[1.8rem] border border-white/10 bg-white/5 p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-200">
                  <ShieldCheck size={23} />
                </div>
                <div>
                  <p className="font-bold text-white">Proprietary seller signal</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    A higher Seller Insight Score™ suggests stronger current positioning, but final strategy should still be calibrated against live MLS data, property condition, and seller goals.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2.5rem] border border-white/10 bg-white p-6 text-slate-950 shadow-2xl shadow-blue-950/30 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                  Seller Insight Score™
                </p>
                <div className="mt-3 flex items-end gap-2">
                  <p className="text-6xl font-bold tracking-tight text-blue-700">{opportunityScore}</p>
                  <p className="pb-2 text-xl font-bold text-slate-400">/100</p>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Based on local market activity near {selectedHome?.zip || "the selected property"}.
                </p>
              </div>

              <div className="rounded-[2rem] bg-emerald-50 px-6 py-5 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">Signal</p>
                <p className="mt-1 text-2xl font-bold text-emerald-700">
                  {opportunityScore >= 88 ? "Strong" : opportunityScore >= 80 ? "Good" : "Watch"}
                </p>
              </div>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {factors.map(({ label, value, helper, icon: Icon }) => (
                <div key={label} className="rounded-[1.6rem] border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</p>
                      <p className="mt-2 text-xl font-bold text-slate-950">{value}</p>
                    </div>
                    <div className="rounded-2xl bg-white p-3 text-blue-700 shadow-sm">
                      <Icon size={21} />
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-600">{helper}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



function SellerActionPlan({ market, selectedHome, timingScore, onRequestReport }) {
  const isStrongTiming = timingScore >= 88;
  const isFastMarket = market.dom <= 14;
  const actionSignal = isStrongTiming ? "Launch Ready" : timingScore >= 82 ? "Prep First" : "Strategic Review";
  const primaryTimeline = isStrongTiming ? "Next 14–21 days" : timingScore >= 82 ? "Next 30–45 days" : "After pricing and prep review";

  const actionWeeks = [
    {
      label: "Step 1",
      title: "Confirm pricing position",
      timing: "Now",
      items: [
        "Compare your estimated value against active competition",
        "Review recent nearby sales and sale-to-list pressure",
        "Choose an aggressive, balanced, or premium launch strategy",
      ],
    },
    {
      label: "Step 2",
      title: "Prepare the home for buyer attention",
      timing: isFastMarket ? "7–14 days" : "2–4 weeks",
      items: [
        "Prioritize high-visibility repairs and presentation items",
        "Plan photography, staging, cleaning, and launch materials",
        "Reduce buyer objections before the first showing",
      ],
    },
    {
      label: "Step 3",
      title: "Launch with a seller strategy",
      timing: primaryTimeline,
      items: [
        "Go live when pricing, presentation, and timing are aligned",
        "Track showing activity and buyer feedback in the first week",
        "Adjust quickly if inventory or buyer urgency shifts",
      ],
    },
  ];

  const outcomeCards = [
    {
      label: "Expected Buyer Activity",
      value: isFastMarket ? "Strong Early Interest" : "Steady Engagement",
      helper: `${market.dom} average days on market suggests ${isFastMarket ? "buyers are moving quickly" : "buyers may take more time to compare options"}.`,
    },
    {
      label: "Primary Risk",
      value: market.active > 40 ? "Competition" : "Pricing Precision",
      helper: market.active > 40
        ? `${market.active} active listings means buyers have more alternatives.`
        : "The biggest opportunity is launching at a price that creates confidence and urgency.",
    },
    {
      label: "Best Next Move",
      value: actionSignal,
      helper: `Recommended plan based on current market timing near ${selectedHome?.zip || "the selected area"}.`,
    },
  ];

  return (
    <section id="seller-action-plan" className="bg-slate-50/70 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[.88fr_1.12fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">
              Seller action plan
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              What to do before you list
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Seller Insight turns the market data into a practical next-step plan so homeowners can move from curiosity to a clear listing strategy.
            </p>

            <div className="mt-6 rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <ClipboardList size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
                    Recommended Path
                  </p>
                  <p className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                    {actionSignal}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Suggested timeline: <span className="font-bold text-slate-950">{primaryTimeline}</span>. Final timing should account for condition, prep needs, buyer demand, and competing listings.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onRequestReport}
                className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-blue-700 px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
              >
                Build My Seller Plan
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {actionWeeks.map((week) => (
              <div key={week.title} className="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
                      {week.label}
                    </p>
                    <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-950">
                      {week.title}
                    </h3>
                  </div>
                  <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700">
                    {week.timing}
                  </div>
                </div>

                <div className="mt-5 grid gap-3">
                  {week.items.map((item) => (
                    <div key={item} className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                      <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={17} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {outcomeCards.map((card) => (
            <div key={card.label} className="rounded-[1.7rem] border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                {card.label}
              </p>
              <p className="mt-2 text-xl font-bold tracking-tight text-slate-950">
                {card.value}
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {card.helper}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MarketTimingForecast({ market, selectedHome, timingScore }) {
  const urgencyLevel = market.dom <= 10 ? "High" : market.dom <= 17 ? "Steady" : "Measured";
  const inventoryPressure = market.active <= 25 ? "Low" : market.active <= 40 ? "Moderate" : "Elevated";
  const listingSignal = timingScore >= 90 ? "List Now" : timingScore >= 82 ? "Prepare to List" : "Watch the Market";
  const listingWindow = timingScore >= 90 ? "Next 2–4 weeks" : timingScore >= 82 ? "Next 30–60 days" : "After preparation and market review";
  const prepTimeline = timingScore >= 90 ? "7–14 days" : timingScore >= 82 ? "2–4 weeks" : "30–60 days";

  const forecastItems = [
    {
      label: "Best Listing Window",
      value: listingWindow,
      helper: "Estimated timing based on buyer demand, active competition, and recent market speed.",
      icon: CalendarDays,
    },
    {
      label: "Buyer Urgency",
      value: urgencyLevel,
      helper: `${market.dom} average days on market suggests ${urgencyLevel.toLowerCase()} buyer decision speed.`,
      icon: TrendingUp,
    },
    {
      label: "Inventory Pressure",
      value: inventoryPressure,
      helper: `${market.active} active listings are currently shaping seller competition near ${selectedHome?.zip || "this area"}.`,
      icon: Home,
    },
    {
      label: "Prep Timeline",
      value: prepTimeline,
      helper: "Recommended time to finalize pricing, prep work, presentation, and launch strategy.",
      icon: CheckCircle2,
    },
  ];

  return (
    <section id="market-timing" className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[2.5rem] border border-slate-200 bg-gradient-to-b from-blue-50 to-white p-6 shadow-sm sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">
                Market timing forecast
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                When should you prepare to list?
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Timing matters because sellers are competing for buyer attention. This forecast helps frame whether the current market favors launching soon, preparing first, or watching inventory before listing.
              </p>

              <div className="mt-6 rounded-[1.8rem] border border-blue-100 bg-white p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
                      Recommended Signal
                    </p>
                    <p className="mt-1 text-3xl font-bold tracking-tight text-slate-950">
                      {listingSignal}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Based on the current timing score of {timingScore}/100 and local activity near {selectedHome?.zip || "the selected property"}.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {forecastItems.map(({ label, value, helper, icon: Icon }) => (
                <div key={label} className="rounded-[1.7rem] border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                        {label}
                      </p>
                      <p className="mt-2 text-xl font-bold tracking-tight text-slate-950">
                        {value}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-blue-50 p-3 text-blue-700">
                      <Icon size={21} />
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-600">
                    {helper}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 rounded-[1.6rem] border border-emerald-100 bg-emerald-50/70 p-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={18} />
              <p className="text-sm leading-6 text-slate-700">
                The strongest listing windows usually combine strong buyer urgency, controlled inventory, polished presentation, and pricing that is aligned with today’s active competition.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PricingPositionAnalyzer({ estimatedValue, competingListings = [], pricingStrategies = [], market, selectedHome }) {
  const prices = [...competingListings.map((item) => item.price), estimatedValue].filter(Boolean);
  const minPrice = Math.min(...prices) * 0.985;
  const maxPrice = Math.max(...prices) * 1.015;
  const range = Math.max(1, maxPrice - minPrice);
  const valuePosition = Math.min(96, Math.max(4, ((estimatedValue - minPrice) / range) * 100));
  const sortedListings = [...competingListings].sort((a, b) => a.price - b.price);
  const belowCount = competingListings.filter((item) => item.price < estimatedValue).length;
  const aboveCount = competingListings.filter((item) => item.price > estimatedValue).length;
  const pricingPosture = belowCount >= 2 ? "Premium position" : aboveCount >= 2 ? "Value position" : "Balanced position";
  const listSaleNumber = parseFloat(String(market.listSale || "0").replace("%", ""));
  const pricingSignal =
    listSaleNumber >= 100
      ? "Recent sale-to-list performance supports confident pricing, but active listings still define what buyers can choose today."
      : "Buyers are showing some pricing sensitivity, so a tighter launch position may create more early traction.";

  return (
    <section id="pricing-position" className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">
              Pricing position analyzer
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              How your home may be positioned
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Compare your estimated value against active competition and review three launch strategies designed around buyer behavior, pricing pressure, and market speed.
            </p>

            <div className="mt-6 rounded-[1.8rem] border border-blue-100 bg-blue-50/70 p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm">
                  <BarChart3 size={23} />
                </div>
                <div>
                  <p className="text-lg font-bold text-slate-950">{pricingPosture}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-700">
                    {selectedHome?.zip ? `Near ${selectedHome.zip}, ` : ""}{pricingSignal}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2.5rem] border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">Your estimate</p>
                <p className="mt-1 text-4xl font-bold tracking-tight text-slate-950">{formatCurrency(estimatedValue)}</p>
              </div>
              <div className="rounded-2xl bg-white px-4 py-3 text-sm font-bold text-blue-700 shadow-sm">
                Compared to {competingListings.length} active listings
              </div>
            </div>

            <div className="mt-8 rounded-[1.8rem] bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <div className="relative h-24">
                <div className="absolute left-0 right-0 top-11 h-2 rounded-full bg-slate-100" />
                <div className="absolute left-0 top-8 text-xs font-bold text-slate-400">{formatCurrency(minPrice)}</div>
                <div className="absolute right-0 top-8 text-xs font-bold text-slate-400">{formatCurrency(maxPrice)}</div>

                {sortedListings.map((listing, index) => {
                  const position = Math.min(94, Math.max(6, ((listing.price - minPrice) / range) * 100));
                  return (
                    <div
                      key={`${listing.address}-marker-${index}`}
                      className="absolute top-7 flex -translate-x-1/2 flex-col items-center"
                      style={{ left: `${position}%` }}
                    >
                      <div className="h-5 w-1 rounded-full bg-slate-300" />
                      <p className="mt-2 whitespace-nowrap text-[11px] font-bold text-slate-500">{formatCurrency(listing.price)}</p>
                    </div>
                  );
                })}

                <div
                  className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
                  style={{ left: `${valuePosition}%` }}
                >
                  <div className="rounded-full bg-blue-700 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-lg shadow-blue-200">
                    Your Home
                  </div>
                  <div className="mt-2 h-10 w-1 rounded-full bg-blue-700" />
                  <p className="mt-1 whitespace-nowrap text-xs font-bold text-blue-700">{formatCurrency(estimatedValue)}</p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Below You</p>
                <p className="mt-2 text-2xl font-bold text-slate-950">{belowCount}</p>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Above You</p>
                <p className="mt-2 text-2xl font-bold text-slate-950">{aboveCount}</p>
              </div>
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">List/Sale</p>
                <p className="mt-2 text-2xl font-bold text-slate-950">{market.listSale}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {pricingStrategies.map((strategy) => (
            <div
              key={strategy.label}
              className={`rounded-[1.8rem] border p-6 shadow-sm transition hover:-translate-y-1 ${
                strategy.featured
                  ? "border-blue-200 bg-blue-50/70 shadow-blue-100/50"
                  : "border-slate-200 bg-white hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/40"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className={`text-xs font-bold uppercase tracking-[0.14em] ${strategy.featured ? "text-blue-700" : "text-slate-500"}`}>
                    {strategy.label}
                  </p>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-slate-950">{formatCurrency(strategy.price)}</p>
                  <p className="mt-2 text-sm font-bold text-blue-700">{strategy.tone}</p>
                </div>
                {strategy.featured && (
                  <span className="rounded-full bg-blue-700 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                    Suggested
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-600">{strategy.summary}</p>

              <div className="mt-5 space-y-3">
                {strategy.bullets.map((bullet) => (
                  <div key={bullet} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                    <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={17} />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-[1.6rem] border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 shrink-0 text-blue-700" size={18} />
            <p className="text-sm leading-6 text-slate-700">
              Pricing recommendations are planning estimates only. Final pricing should be adjusted for condition, upgrades, lot, views, showing readiness, and live MLS competition before launch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompetingListingsSnapshot({ competingListings = [], selectedHome, unavailable, excluded, missingPrice, allCount, filterSummary }) {
  return <SellerListingSection closed={false} listings={competingListings} selectedHome={selectedHome} unavailable={unavailable} excluded={excluded} missingPrice={missingPrice} allCount={allCount} filterSummary={filterSummary} />;
}

function PreviewCard({ selectedHome, calc, totals, market, timingScore, isAnalyzing, estimate }) {
  return (
    <div className="mx-auto max-w-md overflow-hidden rounded-[2rem] bg-slate-100 shadow-xl shadow-blue-100 ring-1 ring-slate-200 lg:max-w-lg">
      <div className="h-28 bg-[linear-gradient(135deg,rgba(11,61,145,.08),rgba(255,255,255,.2)),url('https://images.unsplash.com/photo-1502175353174-a7a70e73b362?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center sm:h-36" />
      <div className="bg-white p-4 sm:p-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{selectedHome ? selectedHome.city + " seller preview" : "Seller preview"}</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {isAnalyzing ? <div className="col-span-2 rounded-2xl bg-blue-50 p-4 text-center"><Loader2 className="mx-auto animate-spin text-blue-700" /><p className="mt-2 text-sm font-bold text-blue-700">Building seller insights...</p></div> : <><Stat label="Demo value illustration" value={selectedHome&&estimate?.ready?formatCurrency(estimate.midpoint):"Unavailable"} icon={Home} /><Stat label="Net Proceeds" value="Use calculator" icon={DollarSign} /><Stat label="Buyer Demand" value="Unavailable" icon={BarChart3} /><Stat label="Timing Score" value="Unavailable" icon={CalendarDays} /></>}
        </div>
      </div>
    </div>
  );
}

function LeadPanel({ showLead, setShowLead, submitted, setSubmitted, form, setForm, submitLead, selectedHome, onViewReport, deliveryStatus, deliveryMessage }) {
  return (
    <div id="lead" className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-xl shadow-slate-200 sm:p-8">
      {!showLead && !submitted ? (
        <div>
          <LockKeyhole className="text-blue-200" size={30} />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight">Get your full Seller Strategy Report</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">Your preview is ready. Unlock a clean report with your score, pricing position, competing listings, action plan, and proceeds estimate.</p>
          <button onClick={() => setShowLead(true)} className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-4 text-sm font-bold text-white transition hover:bg-blue-500">Unlock My Full Report</button>
          <p className="mt-4 text-xs leading-5 text-slate-300">No obligation. Your information is used to prepare the seller report and follow up with next steps.</p>
        </div>
      ) : submitted ? (
        <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5"><CheckCircle2 className="text-emerald-300" size={30} /><h3 className="mt-3 text-lg font-bold">Request received</h3><p className="mt-2 text-sm leading-6 text-slate-300">Thanks{form.name ? `, ${form.name}` : ""}. Your seller strategy report request has been captured.</p>{deliveryMessage && <div className={`mt-4 rounded-xl p-3 text-sm leading-6 ${deliveryStatus === "sent" ? "bg-emerald-400/10 text-emerald-100" : deliveryStatus === "sending" ? "bg-blue-400/10 text-blue-100" : "bg-white/10 text-slate-300"}`}>{deliveryMessage}</div>}<button onClick={onViewReport} className="mt-5 w-full rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500">Preview Seller Report</button><button onClick={() => { setSubmitted(false); setShowLead(true); }} className="mt-4 text-sm font-bold text-blue-200">Submit another request</button></div>
      ) : (
        <div>
          <ClipboardList className="text-blue-200" size={30} />
          <h2 className="mt-4 text-2xl font-semibold tracking-tight">Confirm where to send your report</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">We will prepare a printable Seller Strategy Report with your value range, Seller Insight Score™, pricing strategy, net proceeds, and local market snapshot{selectedHome ? ` for ${selectedHome.address}` : ""}.</p>
          <form className="mt-6 space-y-3" onSubmit={submitLead}>
            <input required value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="w-full rounded-xl border border-white/10 bg-white px-4 py-3 text-sm text-slate-950 outline-none ring-blue-400 transition focus:ring-2" placeholder="Full Name" />
            <input required value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className="w-full rounded-xl border border-white/10 bg-white px-4 py-3 text-sm text-slate-950 outline-none ring-blue-400 transition focus:ring-2" placeholder="Phone" />
            <input required type="email" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="w-full rounded-xl border border-white/10 bg-white px-4 py-3 text-sm text-slate-950 outline-none ring-blue-400 transition focus:ring-2" placeholder="Email" />
            <select required value={form.timeline} onChange={(e) => setForm((p) => ({ ...p, timeline: e.target.value }))} className="w-full rounded-xl border border-white/10 bg-white px-4 py-3 text-sm text-slate-950 outline-none ring-blue-400 transition focus:ring-2"><option value="">When are you thinking about selling?</option><option>ASAP</option><option>1–3 months</option><option>3–6 months</option><option>6+ months</option><option>Just researching</option></select>
            <button type="submit" className="w-full rounded-xl bg-blue-600 px-5 py-4 text-sm font-bold text-white transition hover:bg-blue-500">Preview My Seller Strategy Report</button>
          </form>
          <p className="mt-3 text-center text-xs text-slate-300">Your information is safe and never shared.</p>
        </div>
      )}
    </div>
  );
}

function SellerContactRequest({selectedHome}) {
  const [configured,setConfigured]=useState(null);
  const [form,setForm]=useState({name:"",email:"",phone:"",timeline:"",website:"",consent:false});
  const [status,setStatus]=useState("idle");
  const [message,setMessage]=useState("");
  useEffect(()=>{
    const controller=new AbortController();
    fetch("/api/seller-report",{signal:controller.signal}).then(async r=>r.ok?(await r.json()).configured:false).then(v=>setConfigured(v===true)).catch(()=>{if(!controller.signal.aborted)setConfigured(false)});
    return ()=>controller.abort();
  },[]);
  const update=(key,value)=>setForm(previous=>({...previous,[key]:value}));
  const submit=async e=>{
    e.preventDefault();
    if(!configured||!form.consent||status==="sending")return;
    setStatus("sending");setMessage("");
    try{
      const response=await fetch("/api/seller-report",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,propertyAddress:selectedHome.address})});
      const data=await response.json();
      if(!response.ok||data.success!==true)throw new Error(data.error||"Request could not be delivered.");
      setStatus("sent");setMessage("Your request was sent to Joe Leslie. Thank you!");
    }catch(error){setStatus("error");setMessage(error.message||"Request could not be delivered. Please try again later.");}
  };
  return (
    <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/50 p-5 print:hidden">
      <h3 className="text-lg font-bold text-slate-950">Want a property-specific market review?</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">Ask Joe Leslie, Managing Broker with eXp Realty, to review your home's actual condition, local competition, and pricing options.</p>
      {configured===null?<p className="mt-3 text-sm text-slate-500">Checking contact availability…</p>:!configured?<p className="mt-3 text-sm text-slate-500">Contact delivery is not connected during demo testing. Your report can still be printed or saved.</p>:status==="sent"?<p role="status" className="mt-4 rounded-xl bg-emerald-50 p-4 font-semibold text-emerald-800">{message}</p>:(
        <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={submit}>
          {[["name","Full name","text",true],["email","Email","email",true],["phone","Phone (optional)","tel",false]].map(([key,label,type,required])=><label key={key} className="text-sm font-semibold text-slate-700">{label}<input aria-label={label} type={type} required={required} maxLength={key==="email"?180:120} value={form[key]} onChange={e=>update(key,e.target.value)} className={sellerFieldClass}/></label>)}
          <label className="text-sm font-semibold text-slate-700">Selling timeframe<select aria-label="Selling timeframe" value={form.timeline} onChange={e=>update("timeline",e.target.value)} className={sellerFieldClass}><option value="">Select (optional)</option>{["ASAP","1–3 months","3–6 months","6+ months","Just researching"].map(v=><option key={v}>{v}</option>)}</select></label>
          <div className="hidden" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={form.website} onChange={e=>update("website",e.target.value)}/></div>
          <label className="flex items-start gap-3 text-sm leading-6 text-slate-700 sm:col-span-2"><input type="checkbox" className="mt-1 accent-blue-700" required checked={form.consent} onChange={e=>update("consent",e.target.checked)}/> I agree to send my contact details and entered property address through Formspree to Joe Leslie for a personal follow-up about selling. My calculator amounts and MLS listing data are not included.</label>
          {message&&<p role="alert" className="text-sm text-red-700 sm:col-span-2">{message}</p>}
          <button type="submit" disabled={status==="sending"||!form.consent} className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white disabled:opacity-50 sm:col-span-2">{status==="sending"?"Sending request…":"Request my personal review"}</button>
        </form>
      )}
    </div>
  );
}

function SellerDemoReportModal({selectedHome,profile,filters,estimate,sample,calc,totals,localTax,nearbySales,competingListings,listingData,onClose}) {
  const closeRef=useRef(null);
  useEffect(()=>{
    const previous=document.activeElement;
    closeRef.current?.focus();
    const handle=e=>{if(e.key==="Escape")onClose();};
    document.addEventListener("keydown",handle);
    return ()=>{document.removeEventListener("keydown",handle);previous?.focus?.();};
  },[onClose]);
  const property=subjectNumbers(profile);
  const reportDate=new Date().toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"});
  const filterSummary=filterLabels(filters,profile).join(" · ")||"No optional filters";
  const reportList=(title,items,closed)=>(
    <div className="rounded-2xl border border-slate-200 p-4">
      <h3 className="font-bold text-slate-950">{title}</h3>
      {!items.length?<p className="mt-3 text-sm text-slate-500">{(closed?listingData.closedError:listingData.activeError)?"Feed unavailable for this status.":"No matching priced demo records."}</p>:<div className="mt-3 space-y-3">
        {items.slice(0,5).map(item=><div key={item.id} className="break-inside-avoid rounded-xl bg-slate-50 p-3"><div className="flex flex-wrap justify-between gap-2 text-sm font-bold"><span>{item.address}</span><span>{formatCurrency(item.price)}</span></div>
          <p className="mt-1 text-xs leading-5 text-slate-600">{item.location} · {item.detail}{item.distance!==null?` · ${item.distance.toFixed(2)} mi`:""}</p>
          <p className="text-xs leading-5 text-slate-600">{closed?`Sold ${listingDateLabel(item.closeDate)} · ${item.delta}`:"Active demo listing"} · {item.pricePerSqft===null?"Price/sq ft unavailable":`${formatCurrency(item.pricePerSqft)}/sq ft`}</p>
          <p className="text-xs leading-5 text-slate-500">{item.courtesy?`Listing courtesy of ${item.courtesy}`:"Listing brokerage not provided"}{item.listingId?` · MLS #${item.listingId}`:""} · NWMLS demo via SimplyRETS</p>
        </div>)}</div>}
    </div>
  );
  return (
    <div id="seller-report-overlay" role="dialog" aria-modal="true" aria-labelledby="seller-report-title" className="fixed inset-0 z-[100] overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6">
      <style>{`@media print { @page { margin: 0.5in; } body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } #seller-insight-root > :not(#seller-report-overlay) { display:none!important; } #seller-report-overlay { position:static!important; inset:auto!important; overflow:visible!important; padding:0!important; background:white!important; backdrop-filter:none!important; } #seller-report-print { box-shadow:none!important; border-radius:0!important; } #seller-report-print .report-keep { break-inside:avoid; } #seller-report-print h3 { break-after:avoid; } #seller-report-print p { orphans:2; widows:2; } #seller-report-print > div { gap:12px; } }`}</style>
      <div className="mx-auto max-w-4xl">
        <div className="mb-4 flex flex-wrap justify-between gap-3 print:hidden">
          <button ref={closeRef} onClick={onClose} className="rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-900">Close report</button>
          <button onClick={()=>window.print()} className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white">Print / Save PDF</button>
        </div>
        <div id="seller-report-print" className="overflow-hidden rounded-[2rem] bg-white shadow-2xl">
          <header className="report-keep bg-slate-950 p-6 text-white sm:p-8 print:bg-slate-50 print:text-slate-950">
            <div className="flex flex-wrap items-center justify-between gap-4"><p className="font-bold tracking-wide">Seller Insight</p><span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-900">NWMLS demo · planning only</span></div>
            <h2 id="seller-report-title" className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Seller Strategy Report</h2>
            <p className="mt-3 text-lg font-semibold">{selectedHome.address}</p>
            <p className="mt-1 text-sm text-slate-400 print:text-slate-600">{reportDate} · ZIP {selectedHome.zip}</p>
            <p className="mt-4 text-sm leading-6">Prepared with Seller Insight — {ADVISOR_NAME}, {ADVISOR_TITLE}, {BROKERAGE_NAME}</p>
          </header>
          <div className="space-y-6 p-5 sm:p-8 print:p-0">
            <p className="mt-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-slate-700">This report uses NWMLS demo data, not live market data. It is not a CMA, appraisal, verified home valuation or a recommendation to list at a particular price.</p>
            <div className="report-keep grid grid-cols-2 gap-3 sm:grid-cols-3">
              <ReportMetric label="Bedrooms" value={property.beds??"Not provided"}/><ReportMetric label="Bathrooms" value={property.baths??"Not provided"}/><ReportMetric label="Living area" value={property.sqft===null?"Not provided":`${property.sqft.toLocaleString("en-US")} sq ft`}/>
              <ReportMetric label="Home type" value={homeTypeLabel(property.homeType)}/><ReportMetric label="Location" value={profile.coordinates?"Approximate location available":"Not located"}/><ReportMetric label="ZIP coverage" value="Limited demo"/>
            </div>
            <div className="report-keep rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <h3 className="text-lg font-bold text-slate-950">Illustrative value range</h3><p className="mt-2 text-2xl font-bold text-blue-800">{valueRangeText(estimate)}</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{estimate.reason}{estimate.ready?` Midpoint: ${formatCurrency(estimate.midpoint)}. ${estimate.count} distinct eligible sales used.`:""}</p>
              <p className="mt-2 text-xs leading-5 text-slate-600">Eligibility: same known type, ≤2 miles, ≤180 days, ±25% living area, ±1 bedroom/bathroom; minimum 3 distinct addresses. Low/high price per sq ft × subject area, rounded outward to $5,000. Condition, lot and features not adjusted.</p>
            </div>
            {estimate.ready&&reportList("Sales used in value illustration",estimate.comps,true)}
            <div className="report-keep rounded-2xl border border-slate-200 p-5">
              <h3 className="text-lg font-bold">Net proceeds — user-adjustable assumptions</h3>
              <div className="mt-4 space-y-3">
                <SummaryRow label="Assumed sale price" value={formatCurrency(calc.value)}/>
                <SummaryRow label={`Commission (${calc.commissionRate.toFixed(1)}%)`} value={`-${formatCurrency(totals.commission)}`}/>
                <SummaryRow label={`Estimated state + local transfer tax (${calc.reetYear} schedule)`} value={`-${formatCurrency(totals.excise)}`}/>
                <SummaryRow label="Assumed title / escrow fees" value={`-${formatCurrency(calc.titleEscrowFee)}`}/>
                <SummaryRow label="Assumed mortgage payoff" value={`-${formatCurrency(calc.mortgage)}`}/>
              </div><div className="mt-4 rounded-xl bg-emerald-50 p-4"><SummaryRow label="Illustrative net proceeds" value={formatCurrency(totals.net)}/></div>
              <p className="mt-3 text-xs leading-5 text-slate-600">The sale price and expenses are calculator inputs, not verified values. State REET uses graduated {calc.reetYear} rates; local tax assumption: {localTax.label} at {(localTax.rate*100).toFixed(2)}%, not a verified jurisdiction rate. Verify rates and actual payoff for the closing date.</p>
            </div>
            <div className="report-keep rounded-2xl border border-slate-200 p-5">
              <h3 className="text-lg font-bold">ZIP market sample (before optional filters)</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <ReportMetric label="Closed demo properties" value={sample.soldCount??"Unavailable"}/><ReportMetric label="Active demo properties" value={sample.activeCount??"Unavailable"}/>
                <ReportMetric label={`Median sold price (n=${sample.medianSold.count})`} value={metricCurrency(sample.medianSold.value)}/><ReportMetric label={`Median asking price (n=${sample.medianAsk.count})`} value={metricCurrency(sample.medianAsk.value)}/>
                <ReportMetric label={`Median days on market (n=${sample.medianDom.count})`} value={metricNumber(sample.medianDom.value)}/><ReportMetric label={`Average sale/list (n=${sample.saleToList.count})`} value={metricPercent(sample.saleToList.value)}/>
              </div><p className="mt-3 text-xs leading-5 text-slate-600">Source: up to 50 returned records per status. Unknown fields excluded from individual statistics. No buyer demand or timing score. {listingData.lastUpdate?`Feed refresh: ${listingData.lastUpdate}.`:"Feed refresh timestamp not provided."}</p>
            </div>
            <div><h3 className="text-lg font-bold">Property comparison sample</h3><p className="mt-1 text-xs leading-5 text-slate-600">{filterSummary} · Up to five records shown per status; exact subject matches excluded. These are ZIP-based suggestions, not verified comparable properties.</p>
              <div className="mt-3 grid gap-4 lg:grid-cols-2">{reportList("Recent closed sales",nearbySales,true)}{reportList("Active competition",competingListings,false)}</div>
            </div>
            <div className="report-keep rounded-2xl border border-slate-200 p-5"><h3 className="text-lg font-bold">Seller action plan</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-700"><li>Have Joe verify the property details and review live, appropriately matched comparables.</li><li>Confirm actual payoff, local taxes, commission agreement, and any repair or closing credits.</li><li>Review competing listings, condition, presentation and timing before choosing a launch price.</li></ol>
            </div>
            <p className="text-xs leading-5 text-slate-500">Listing data: NWMLS demo via SimplyRETS. Information is not guaranteed; verify independently. All estimates are informational planning examples only. {ADVISOR_NAME} · {ADVISOR_TITLE} · {BROKERAGE_NAME}.</p>
            <SellerContactRequest selectedHome={selectedHome}/>
          </div>
        </div>
      </div>
    </div>
  );
}


function SellerReportModal({
  selectedHome,
  calc,
  totals,
  market,
  timingScore,
  form,
  reetBreakdown,
  localTax,
  nearbySales = [],
  competingListings = [],
  pricingStrategies = [],
  onClose,
}) {
  const reportDate = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  const propertyAddress = selectedHome?.address || "Property Address Not Selected";
  const ownerName = form.name || "Seller";

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm print:static print:overflow-visible print:bg-white print:p-0 print:backdrop-blur-0">
      <style>{`@media print { @page { margin: 0.45in; } body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } .print-break { break-before: page; } }`}</style>
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 flex items-center justify-between gap-3 print:hidden">
          <button onClick={onClose} className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-slate-900 shadow-sm">Close</button>
          <button onClick={() => window.print()} className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-blue-700">Print / Save PDF Report</button>
        </div>

        <div className="overflow-hidden rounded-[2rem] bg-white shadow-2xl print:rounded-none print:shadow-none">
          <div className="bg-slate-950 p-8 text-white print:bg-white print:text-slate-950">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-200 print:text-blue-700">Seller Insight</p>
                <h2 className="mt-3 text-4xl font-semibold tracking-tight">Seller Strategy Report</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 print:text-slate-600">Prepared for {ownerName} • {reportDate}</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-5 text-right print:border print:border-slate-200 print:bg-white">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-300 print:text-slate-300">Estimated Net</p>
                <p className="mt-1 text-3xl font-bold text-emerald-300 print:text-emerald-600">{formatCurrency(totals.net)}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 p-8 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue-700">Property</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-950">{propertyAddress}</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <ReportMetric label="Estimated Sale Price" value={formatCurrency(calc.value)} />
                <ReportMetric label="Mortgage Payoff" value={formatCurrency(calc.mortgage)} />
                <ReportMetric label="Buyer Demand" value={market.demand} />
                <ReportMetric label="Timing Score" value={`${timingScore}/100`} />
              </div>

              <div className="mt-7 rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <h4 className="text-lg font-bold text-slate-950">Recommended Next Steps</h4>
                <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                  <p><strong>1. Confirm value range:</strong> Review recent comparable sales and active competition for the property.</p>
                  <p><strong>2. Validate net proceeds:</strong> Confirm mortgage payoff, title/escrow charges, and any seller-paid costs.</p>
                  <p><strong>3. Prepare pricing strategy:</strong> Choose a launch price based on buyer demand, days on market, and competing listings.</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <h4 className="text-lg font-bold text-slate-950">Proceeds Summary</h4>
              <div className="mt-5 space-y-4">
                <SummaryRow label="Estimated Sale Price" value={formatCurrency(calc.value)} />
                <SummaryRow label={`Commission (${calc.commissionRate.toFixed(1)}%)`} value={`-${formatCurrency(totals.commission)}`} negative />
                <SummaryRow label="WA REET + Local Tax" value={`-${formatCurrency(totals.excise)}`} negative />
                <SummaryRow label="Title & Escrow Fees" value={`-${formatCurrency(calc.titleEscrowFee)}`} negative />
                <SummaryRow label="Mortgage Payoff" value={`-${formatCurrency(calc.mortgage)}`} negative />
              </div>
              <div className="mt-6 rounded-2xl bg-emerald-50 p-5">
                <p className="text-sm font-semibold text-slate-600">Estimated Net Proceeds</p>
                <p className="mt-1 text-3xl font-bold text-emerald-600">{formatCurrency(totals.net)}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 p-8">
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-3xl border border-blue-100 bg-blue-50 p-5">
                <h4 className="font-bold text-slate-950">Tax Breakdown</h4>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <ReportMetric label="WA REET" value={formatCurrency(totals.stateReet)} />
                  <ReportMetric label="Local Tax" value={formatCurrency(totals.localTransferTax)} />
                  <ReportMetric label="Total Tax" value={formatCurrency(totals.excise)} />
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-600">Local estimate: {localTax.label} at {(localTax.rate * 100).toFixed(2)}%.</p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <h4 className="font-bold text-slate-950">Market Snapshot</h4>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <ReportMetric label="Recent Sales" value={market.sold} />
                  <ReportMetric label="Avg. Days" value={market.dom} />
                  <ReportMetric label="List/Sale" value={market.listSale} />
                  <ReportMetric label="Active Listings" value={market.active} />
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3 print-break">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <h4 className="font-bold text-slate-950">Pricing Strategy</h4>
                <div className="mt-4 space-y-3">
                  {pricingStrategies.slice(0, 3).map((strategy) => (
                    <div key={strategy.label} className={`rounded-2xl p-4 ${strategy.featured ? "bg-blue-50 ring-1 ring-blue-100" : "bg-slate-50"}`}>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-bold text-slate-950">{strategy.label}</p>
                        <p className="text-sm font-bold text-blue-700">{formatCurrency(strategy.price)}</p>
                      </div>
                      <p className="mt-2 text-xs leading-5 text-slate-600">{strategy.tone}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <h4 className="font-bold text-slate-950">Recent Nearby Sales</h4>
                <div className="mt-4 space-y-3">
                  {nearbySales.slice(0, 3).map((sale, index) => (
                    <div key={`${sale.address}-${index}`} className="rounded-2xl bg-slate-50 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-bold text-slate-950">{sale.address}</p>
                        <p className="text-sm font-bold text-emerald-600">{formatCurrency(sale.price)}</p>
                      </div>
                      <p className="mt-2 text-xs leading-5 text-slate-600">{sale.detail} • {sale.delta}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <h4 className="font-bold text-slate-950">Active Competition</h4>
                <div className="mt-4 space-y-3">
                  {competingListings.slice(0, 3).map((listing, index) => (
                    <div key={`${listing.address}-${index}`} className="rounded-2xl bg-slate-50 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-bold text-slate-950">{listing.address}</p>
                        <p className="text-sm font-bold text-blue-700">{formatCurrency(listing.price)}</p>
                      </div>
                      <p className="mt-2 text-xs leading-5 text-slate-600">{listing.detail} • {listing.daysActive == null ? "Unavailable" : `${listing.daysActive} days`} active</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-3xl border border-emerald-100 bg-emerald-50 p-5">
              <h4 className="font-bold text-slate-950">Suggested Seller Action Plan</h4>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Step 1</p>
                  <p className="mt-2 text-sm font-bold text-slate-950">Confirm value range</p>
                  <p className="mt-2 text-xs leading-5 text-slate-600">Review live comps, active competition, and property condition.</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Step 2</p>
                  <p className="mt-2 text-sm font-bold text-slate-950">Prepare launch plan</p>
                  <p className="mt-2 text-xs leading-5 text-slate-600">Finalize pricing, photography, prep items, and marketing timeline.</p>
                </div>
                <div className="rounded-2xl bg-white p-4 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Step 3</p>
                  <p className="mt-2 text-sm font-bold text-slate-950">Launch strategically</p>
                  <p className="mt-2 text-xs leading-5 text-slate-600">Maximize first-week exposure and monitor buyer response.</p>
                </div>
              </div>
            </div>

            <p className="mt-8 text-xs leading-5 text-slate-500">This report is a preliminary estimate for planning purposes only. Values, taxes, fees, commissions, and market conditions should be verified before making financial decisions. This is not a commitment to list, lend, or provide financial advice.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ReportMetric({ label, value }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <p className="mt-2 text-xl font-bold text-slate-950">{value}</p>
    </div>
  );
}

function ModernInput({ label, value, onChange }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
      <label className="text-sm font-medium text-slate-600">{label}</label>
      <div className="mt-3 flex items-center rounded-2xl border border-slate-200 bg-white shadow-sm focus-within:ring-2 focus-within:ring-blue-200">
        <span className="border-r border-slate-200 px-4 py-3 text-slate-500">$</span>
        <input
          value={Number(value || 0).toLocaleString("en-US")}
          onChange={(e) => onChange(e.target.value)}
          inputMode="numeric"
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-base font-semibold text-slate-950 outline-none"
        />
      </div>
    </div>
  );
}

function SliderInput({ label, value, min, max, step, onChange }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex items-center justify-between gap-4">
        <label className="text-sm font-medium text-slate-600">{label}</label>
        <div className="flex items-center rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
          <span className="mr-1 text-sm font-bold text-slate-500">$</span>
          <input
            value={Number(value || 0).toLocaleString("en-US")}
            onChange={(e) => onChange(e.target.value)}
            inputMode="numeric"
            className="w-28 bg-transparent text-right text-sm font-bold text-slate-950 outline-none"
          />
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-5 w-full accent-blue-700"
      />
      <div className="mt-2 flex items-center justify-between text-xs font-medium text-slate-300">
        <span>{formatCurrency(min)}</span>
        <span>{formatCurrency(max)}</span>
      </div>
    </div>
  );
}

function SummaryRow({ label, value, negative = false }) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <span className="leading-6 text-slate-600">{label}</span>
      <span className={`shrink-0 font-bold ${negative ? "text-slate-950" : "text-slate-950"}`}>{value}</span>
    </div>
  );
}

function InsightCard({ icon: Icon, label, value, sub, green = false }) {
  return <div className="rounded-[1.6rem] border border-slate-200 bg-white p-5 shadow-sm"><div className={`flex h-9 w-9 items-center justify-center rounded-xl ${green ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-700"}`}><Icon size={22} /></div><p className="mt-5 text-sm font-medium text-slate-500">{label}</p><p className={`mt-1 text-lg font-bold sm:text-xl ${green ? "text-emerald-600" : "text-slate-950"}`}>{value}</p><p className="mt-2 text-sm leading-5 text-slate-500">{sub}</p></div>;
}

function Stat({ label, value, icon: Icon, green = false }) {
  return <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3"><div className="flex items-start justify-between gap-2"><div><p className="text-xs text-slate-500">{label}</p><p className={`mt-1 text-lg font-bold sm:text-xl ${green ? "text-emerald-600" : "text-slate-950"}`}>{value}</p></div><div className={`flex h-9 w-9 items-center justify-center rounded-xl ${green ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-700"}`}><Icon size={18} /></div></div></div>;
}

function Metric({ value, label }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm"><p className="text-2xl font-bold text-blue-700">{value}</p><p className="mt-1 text-xs font-medium text-slate-500">{label}</p></div>;
}
