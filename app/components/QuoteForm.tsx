"use client";
import { site } from "@/lib/site";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  validateQuote,
  type QuoteValues,
  type QuoteErrors,
} from "@/lib/validateQuote";

// One style for every field: change it here, it changes everywhere
function fieldClass(hasError: boolean) {
  return `mt-1 w-full rounded-xl border bg-white px-4 py-3 text-base focus:outline-none focus:ring-2 ${
    hasError
      ? "border-red-600 focus:border-red-600 focus:ring-red-600/30"
      : "border-slate-300 focus:border-water focus:ring-water/30"
  }`;
}

const labelClass = "block text-sm font-semibold text-navy";

export default function QuoteForm() {
  const searchParams = useSearchParams();
  const urlService = searchParams.get("service") ?? "";
  const urlPostcode = searchParams.get("postcode") ?? "";

  // Never trust the URL: only accept a service that's really on our list
  const startService = site.services.some((s) => s.name === urlService)
    ? urlService
    : "";

  const [values, setValues] = useState<QuoteValues>({
    name: "",
    phone: "",
    email: "",
    postcode: urlPostcode,
    service: startService,
    message: "",
  });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [sent, setSent] = useState(false);

  // Tidy the address bar: keep #quote, drop ?service=...&postcode=...
  useEffect(() => {
    if (urlService || urlPostcode) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.hash,
      );
      document.getElementById("quote")?.scrollIntoView();
    }
  }, [urlService, urlPostcode]);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    setValues({ ...values, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof QuoteValues]) {
      setErrors({ ...errors, [e.target.name]: undefined });
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateQuote(values);
    setErrors(found);

    const firstProblem = Object.keys(found)[0];
    if (firstProblem) {
      document.getElementById(`quote-${firstProblem}`)?.focus();
      return;
    }

    setSent(true);
  }

  return (
    <section
      id="quote"
      aria-labelledby="quote-heading"
      className="scroll-mt-28 bg-water/5 py-16"
    >
      <div className="container-page grid gap-10 lg:grid-cols-5 lg:items-start">
        <div className="lg:col-span-2">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wide text-water">
              Free quote
            </p>
            <h2
              id="quote-heading"
              className="mt-3 text-3xl font-extrabold text-balance text-navy md:text-4xl"
            >
              Get your free, fixed&#8209;price quote
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Tell us what's wrong and we'll get back to you with a clear price,
              usually the same day.
            </p>
          </div>
          <h3 className="mt-8 text-lg font-bold text-navy">
            What happens next
          </h3>
          <ol className="mt-4 grid gap-4">
            <li className="flex gap-3">
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white"
                aria-hidden="true"
              >
                1
              </span>
              <p>
                <strong className="text-navy">We call you back</strong>, usually
                within a few hours, to understand the job.
              </p>
            </li>
            <li className="flex gap-3">
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white"
                aria-hidden="true"
              >
                2
              </span>
              <p>
                <strong className="text-navy">You get a fixed price</strong>,
                agreed before any work starts.
              </p>
            </li>
            <li className="flex gap-3">
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white"
                aria-hidden="true"
              >
                3
              </span>
              <p>
                <strong className="text-navy">We book a time</strong> that suits
                you.
              </p>
            </li>
          </ol>

          <p className="mt-8 rounded-xl border border-sun bg-sun/15 px-4 py-3 text-navy">
            <strong>Emergency?</strong> Don't wait for a quote. Call{" "}
            <a
              href={site.phoneHref}
              className="font-bold underline underline-offset-4"
            >
              {site.phone}
            </a>
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8 lg:col-span-3">
          {sent ? (
            <div role="status" className="grid gap-3 text-center">
              <p className="text-2xl font-extrabold text-navy">
                Thanks, {values.name.split(" ")[0]}!
              </p>
              <p className="text-slate-700">
                We'll call you on <strong>{values.phone}</strong> to talk about
                your {values.service.toLowerCase()}.
              </p>
              <p className="text-sm text-slate-500">
                This is a demo site, so no message was actually sent.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid gap-5 sm:grid-cols-2"
            >
              <div>
                <label htmlFor="quote-name" className={labelClass}>
                  Full name
                </label>
                <input
                  id="quote-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={
                    errors.name ? "quote-name-error" : undefined
                  }
                  className={fieldClass(!!errors.name)}
                />
                {errors.name && (
                  <p
                    id="quote-name-error"
                    className="mt-1 text-sm font-medium text-red-700"
                  >
                    <span className="sr-only">Error: </span>
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="quote-phone" className={labelClass}>
                  Phone
                </label>
                <input
                  id="quote-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={handleChange}
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={
                    errors.phone ? "quote-phone-error" : undefined
                  }
                  className={fieldClass(!!errors.phone)}
                />
                {errors.phone && (
                  <p
                    id="quote-phone-error"
                    className="mt-1 text-sm font-medium text-red-700"
                  >
                    <span className="sr-only">Error: </span>
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="quote-email" className={labelClass}>
                  Email{" "}
                  <span className="font-normal text-slate-500">(optional)</span>
                </label>
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={
                    errors.email ? "quote-email-error" : undefined
                  }
                  className={fieldClass(!!errors.email)}
                />
                {errors.email && (
                  <p
                    id="quote-email-error"
                    className="mt-1 text-sm font-medium text-red-700"
                  >
                    <span className="sr-only">Error: </span>
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="quote-postcode" className={labelClass}>
                  Postcode
                </label>
                <input
                  id="quote-postcode"
                  name="postcode"
                  type="text"
                  autoComplete="postal-code"
                  value={values.postcode}
                  onChange={handleChange}
                  aria-invalid={errors.postcode ? true : undefined}
                  aria-describedby={
                    errors.postcode ? "quote-postcode-error" : undefined
                  }
                  className={`${fieldClass(!!errors.postcode)} uppercase`}
                />
                {errors.postcode && (
                  <p
                    id="quote-postcode-error"
                    className="mt-1 text-sm font-medium text-red-700"
                  >
                    <span className="sr-only">Error: </span>
                    {errors.postcode}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="quote-service" className={labelClass}>
                  Service
                </label>
                <select
                  id="quote-service"
                  name="service"
                  value={values.service}
                  aria-invalid={errors.service ? true : undefined}
                  aria-describedby={
                    errors.service ? "quote-service-error" : undefined
                  }
                  onChange={handleChange}
                  className={fieldClass(!!errors.service)}
                >
                  <option value="" disabled>
                    Choose a service
                  </option>
                  {site.services.map((service) => (
                    <option key={service.name} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p
                    id="quote-service-error"
                    className="mt-1 text-sm font-medium text-red-700"
                  >
                    <span className="sr-only">Error: </span>
                    {errors.service}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="quote-message" className={labelClass}>
                  What's the problem?
                </label>
                <textarea
                  id="quote-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={
                    errors.message ? "quote-message-error" : undefined
                  }
                  onChange={handleChange}
                  className={fieldClass(!!errors.message)}
                />
                {errors.message && (
                  <p
                    id="quote-message-error"
                    className="mt-1 text-sm font-medium text-red-700"
                  >
                    <span className="sr-only">Error: </span>
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="rounded-xl bg-navy px-6 py-3 font-bold text-white hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  Request my free quote
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
