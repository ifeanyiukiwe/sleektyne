"use client";

import dynamic from "next/dynamic";

const FooterMap = dynamic(() => import("./FooterMap"), {
  ssr: false,
  loading: () => (
    <div className="h-72 rounded-2xl bg-white/10" aria-hidden="true" />
  ),
});

export default function FooterMapLoader() {
  return <FooterMap />;
}
