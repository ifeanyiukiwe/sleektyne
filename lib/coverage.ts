import { site } from "@/lib/site";

export type Result =
  | {
      status: "covered" | "extended";
      district: string;
      regions: string[];
      towns: string[];
    }
  | { status: "outside"; district: string }
  | { status: "invalid" };

export function checkPostcode(input: string): Result {
  // 1. Clean up: remove all spaces, make it upper case
  const clean = input.replace(/\s+/g, "").toUpperCase();

  // 2. Is it shaped like a real UK postcode?
  const valid = /^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(clean);
  if (!valid) return { status: "invalid" };

  // 3. The district is everything except the last 3 characters
  const district = clean.slice(0, -3);

  // 4. Find every town, in any region, that uses this district
  const matches = site.areas.flatMap((area) =>
    area.towns
      .filter((town) => town.postcodes.includes(district))
      .map((town) => ({
        region: area.region,
        tier: area.tier,
        town: town.name,
      })),
  );

  if (matches.length === 0) return { status: "outside", district };

  // Covered beats extended if a district appears in both
  const status = matches.some((m) => m.tier === "covered")
    ? "covered"
    : "extended";
  const regions = [...new Set(matches.map((m) => m.region))];
  const towns = matches.map((m) => m.town);

  return { status, district, regions, towns };
}
