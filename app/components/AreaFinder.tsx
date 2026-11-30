"use client";
import { useState } from "react";
import { site } from "@/lib/site";
type Result =
  | { status: "covered" | "extended"; district: string; region: string }
  | { status: "outside"; district: string }
  | { status: "invalid" };
export default function AreaFinder() {
  const [postcode, setPostcode] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const matchedRegion =
    result && (result.status === "covered" || result.status === "extended")
      ? result.region
      : null;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // 1. Clean up: remove all spaces, make it upper case
    const clean = postcode.replace(/\s+/g, "").toUpperCase();

    // 2. Too short to be a full UK postcode?
    if (clean.length < 5) {
      setResult({ status: "invalid" });
      return;
    }

    // 3. The district is everything except the last 3 characters
    const district = clean.slice(0, -3);

    // 4. Find the region that lists this district
    const area = site.areas.find((a) => a.postcodes.includes(district));

    if (!area) {
      setResult({ status: "outside", district });
    } else {
      setResult({ status: area.tier, district, region: area.region });
    }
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
            {result.region}). Call us or request a free quote.
          </p>
        )}
        {result?.status === "extended" && (
          <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-amber-900">
            <strong>We may be able to help in {result.district}</strong> (
            {result.region}). Call us to check availability; a small travel
            charge may apply.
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
            Please enter a full postcode, for example NE61 2AB.
          </p>
        )}
      </div>
      <ul className="mt-10 grid gap-8 md:grid-cols-2">
        {site.areas.map((area) => {
          const isMatch = area.region === matchedRegion;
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
                {area.towns.map((town) => (
                  <li
                    key={town}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700"
                  >
                    {town}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
