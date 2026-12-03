import Link from "next/link";
import { site } from "@/lib/site";
import { PhoneIcon } from "@heroicons/react/24/outline";
import FooterMapLoader from "./FooterMapLoader";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}
export default async function Footer() {
  const year = await getYear();

  return (
    <footer className="mt-16 bg-navy text-white/80">
      <div className="container-page pt-14">
        <FooterMapLoader />
      </div>
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Column 1: brand */}

        <div>
          <Link
            href="/"
            aria-label={`${site.name}, home`}
            className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span
              aria-hidden="true"
              className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-navy to-water text-sun"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M12 2.5c-.3 0-.6.15-.8.4C9.6 5 6 9.6 6 14a6 6 0 0 0 12 0c0-4.4-3.6-9-5.2-11.1a1 1 0 0 0-.8-.4Z" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-xl font-extrabold tracking-tight text-white">
                Sleektyne
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
                Home Services
              </span>
            </span>
          </Link>
          <p className="mt-4 text-sm">{site.tagline}</p>
        </div>

        {/* Column 2: quick links (yours, unchanged) */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
            Quick links
          </h2>
          <nav aria-label="Footer" className="mt-4">
            <ul className="grid gap-2">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="underline-offset-4 hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Column 3: areas, one link per region */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
            Areas we cover
          </h2>
          <ul className="mt-4 grid gap-2">
            {site.areas.map((area) => (
              <li key={area.region}>
                <Link
                  href="/#areas"
                  className="underline-offset-4 hover:text-white hover:underline"
                >
                  {area.region}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: contact, no map, each detail once */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
            Contact
          </h2>
          <address className="mt-4 grid gap-2 not-italic">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 underline-offset-4 hover:text-white hover:underline"
            >
              <PhoneIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="break-all underline-offset-4 hover:text-white hover:underline"
            >
              {site.email}
            </a>
            <p>24/7 emergency call-outs</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm sm:flex-row sm:justify-between">
          {/* copyright with {year}, and the demo credit */}
          <p>© {year} Sleektyne Home Services</p>
          <p>
            Fictional business, built as a portfolio project by{" "}
            <a
              href="https://www.ifeanyiukiwe.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline underline-offset-4"
            >
              Ojo Ukiwe
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
