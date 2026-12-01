"use client";
import { useState } from "react";
import { site } from "@/lib/site";
type Result =
  | {
      status: "covered" | "extended";
      district: string;
      regions: string[];
      towns: string[];
    }
  | { status: "outside"; district: string }
  | { status: "invalid" };
export default function AreaFinder() {
  const [postcode, setPostcode] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const matched =
    result && (result.status === "covered" || result.status === "extended")
      ? result
      : null;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // 1. Clean up: remove all spaces, make it upper case
    const clean = postcode.replace(/\s+/g, "").toUpperCase();

    // 2. Is it shaped like a real UK postcode?
    const valid = /^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(clean);
    if (!valid) {
      setResult({ status: "invalid" });
      return;
    }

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

    if (matches.length === 0) {
      setResult({ status: "outside", district });
      return;
    }

    // Covered beats extended if a district appears in both
    const status = matches.some((m) => m.tier === "covered")
      ? "covered"
      : "extended";
    const regions = [...new Set(matches.map((m) => m.region))];
    const towns = matches.map((m) => m.town);

    setResult({ status, district, regions, towns });
  }
  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="mt-6 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label
            htmlFor="postcode"
            className="block text-sm font-semibold text-navy"
          >
            Enter your postcode
          </label>
          <input
            type="text"
            id="postcode"
            value={postcode}
            placeholder="e.g. NE61 2AB"
            onChange={(e) => setPostcode(e.target.value)}
            autoComplete="postal-code"
            className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base uppercase placeholder:normal-case placeholder:text-slate-400 focus:border-water focus:outline-none focus:ring-2 focus:ring-water/30"
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-navy px-6 py-3 font-bold text-white hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        >
          Check
        </button>
      </form>
      <div role="status" aria-live="polite" className="mt-4 max-w-xl">
        {result?.status === "covered" && (
          <p className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-green-800">
            <strong>Great news, we cover {result.district}</strong> (
            {result.towns.join(", ")}). Call us or request a free quote.
          </p>
        )}
        {result?.status === "extended" && (
          <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900">
            <strong>We may be able to help in {result.district}</strong> (
            {result.towns.join(", ")}). Call us to check availability; a small
            travel charge may apply.
          </p>
        )}
        {result?.status === "outside" && (
          <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700">
            <strong>Sorry, {result.district} is outside our usual area.</strong>{" "}
            For larger projects, give us a call and we'll see what we can do.
          </p>
        )}
        {result?.status === "invalid" && (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800">
            Please enter a valid UK postcode, for example NE61 2AB.
          </p>
        )}
      </div>
      <ul className="mt-10 grid gap-8 md:grid-cols-2">
        {site.areas.map((area) => {
          const isMatch = matched?.regions.includes(area.region) ?? false;
          return (
            <li
              key={area.region}
              className={`rounded-2xl border p-5 transition-colors ${
                isMatch ? "border-water bg-water/5" : "border-transparent"
              }`}
            >
              <h3 className="text-xl font-bold text-navy">
                {area.region}
                {isMatch && (
                  <span className="ml-2 rounded-full bg-water px-2 py-0.5 align-middle text-xs font-semibold text-white">
                    Your area
                  </span>
                )}
              </h3>
              {area.tier === "extended" && (
                <p className="mt-1 text-sm text-slate-500">
                  Call us to check availability
                </p>
              )}
              <ul className="mt-3 flex flex-wrap gap-2">
                {area.towns.map((town) => {
                  const isTown = matched?.towns.includes(town.name) ?? false;
                  return (
                    <li
                      key={town.name}
                      className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                        isTown
                          ? "border-water bg-water font-semibold text-white"
                          : "border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      {town.name}
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
