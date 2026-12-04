"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export default function Brands() {
  const [paused, setPaused] = useState(false);

  const list = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center gap-12 pr-12 ${
        hidden
          ? "motion-reduce:hidden"
          : "motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0"
      }`}
    >
      {site.brands.map((brand) => (
        <li
          key={brand}
          className="whitespace-nowrap text-2xl font-extrabold text-slate-500"
        >
          {brand}
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-labelledby="brands-heading"
      className="border-y border-slate-200 bg-white py-10"
    >
      <div className="container-page flex items-center justify-between gap-4">
        <h2
          id="brands-heading"
          className="text-sm font-bold uppercase tracking-wide text-slate-500"
        >
          We repair and service all major boiler brands
        </h2>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-pressed={paused}
          className="shrink-0 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-water hover:text-water motion-reduce:hidden"
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <div className="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div
          className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:justify-center"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          {list(false)}
          {list(true)}
        </div>
      </div>

      <p className="container-page mt-4 text-xs text-slate-500">
        Brand names are trademarks of their respective owners.
      </p>
    </section>
  );
}
