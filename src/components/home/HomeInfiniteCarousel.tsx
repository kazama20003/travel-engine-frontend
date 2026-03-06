"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

type Brand = {
  label: string;
  className: string;
};

const brands: Brand[] = [
  { label: "RAYMOND\nJAMES", className: "text-black/20 font-semibold leading-[0.8]" },
  { label: "Goldman\nSachs", className: "text-black font-extrabold leading-[0.86]" },
  { label: "IBM", className: "text-black font-black tracking-tight" },
  { label: "Google", className: "text-black font-semibold tracking-tight" },
  { label: "IBM", className: "text-black font-black tracking-tight" },
  { label: "Microsoft", className: "text-black font-semibold tracking-tight" },
  { label: "Goldman\nSachs", className: "text-black font-extrabold leading-[0.86]" },
];

const duplicatedBrands = [...brands, ...brands];

export function HomeInfiniteCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let tween: gsap.core.Tween | null = null;

    const startAnimation = () => {
      tween?.kill();
      const distance = track.scrollWidth / 2;
      tween = gsap.to(track, {
        x: -distance,
        duration: 32,
        ease: "none",
        repeat: -1,
      });
    };

    startAnimation();

    const resizeObserver = new ResizeObserver(() => {
      startAnimation();
    });

    resizeObserver.observe(track);

    return () => {
      tween?.kill();
      resizeObserver.disconnect();
      gsap.set(track, { clearProps: "transform" });
    };
  }, []);

  return (
    <section className="mt-10 home-page-shell py-14">
      <h2 className="text-center text-[36px] font-medium tracking-tight text-[#0E1320] sm:text-[42px]">
        Partner Airlines
      </h2>

      <div className="mt-8 overflow-hidden">
        <div ref={trackRef} className="flex w-max items-center gap-4 pl-4 pr-4 will-change-transform">
          {duplicatedBrands.map((brand, index) => (
            <article
              key={`${brand.label}-${index}`}
              className="flex h-[98px] min-w-[240px] items-center rounded-[8px] bg-white/45 px-8 sm:min-w-[270px]"
            >
              <p className={`whitespace-pre-line text-[50px] leading-[0.9] ${brand.className}`}>
                {brand.label}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
