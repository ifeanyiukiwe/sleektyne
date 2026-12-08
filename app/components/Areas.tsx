import { site } from "@/lib/site";
import AreaFinder from "./AreaFinder";
import { Suspense } from "react";
export default function Areas() {
  return (
    <section
      id="areas"
      aria-labelledby="areas-heading"
      className="scroll-mt-28 py-16"
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wide text-water-dark">
            Areas we cover
          </p>
          <h2
            id="areas-heading"
            className="mt-3 text-3xl font-extrabold text-navy md:text-4xl"
          >
            Local plumbers you can count on
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            We cover Newcastle, North Tyneside and south-east Northumberland as
            standard, and travel further north and west for the right job.
          </p>
        </div>

        <Suspense fallback={null}>
          <AreaFinder />
        </Suspense>
      </div>
    </section>
  );
}
