"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const placeholder = (
  <div className="h-72 rounded-2xl bg-white/10" aria-hidden="true" />
);

const FooterMap = dynamic(() => import("./FooterMap"), {
  ssr: false,
  loading: () => (
    <div className="h-72 rounded-2xl bg-white/10" aria-hidden="true" />
  ),
});

export default function FooterMapLoader() {
  const [showMap, setShowMap] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShowMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-72">
      {showMap ? <FooterMap /> : placeholder}
    </div>
  );
}
