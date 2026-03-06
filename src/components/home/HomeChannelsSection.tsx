"use client";

import {
  BadgeCheck,
  Compass,
  Globe2,
  MapPin,
  PlaneTakeoff,
  Star,
} from "lucide-react";
import { gsap } from "gsap";
import { useEffect, useMemo, useRef } from "react";
import type { LucideIcon } from "lucide-react";

type GoogleReview = {
  name: string;
  route: string;
  comment: string;
  rating: number;
  icon: LucideIcon;
};

const reviews: GoogleReview[] = [
  {
    name: "Daniel R.",
    route: "Lima -> Cusco",
    comment:
      "Reserva super rapida y el soporte me respondio en minutos. Todo salio puntual y sin sorpresas.",
    rating: 5,
    icon: PlaneTakeoff,
  },
  {
    name: "Camila P.",
    route: "Bogota -> Cancun",
    comment:
      "Encontre mejor tarifa que en otras apps. El proceso fue claro y recibi recordatorios utiles.",
    rating: 5,
    icon: Globe2,
  },
  {
    name: "Marcus T.",
    route: "Madrid -> Roma",
    comment:
      "Perfecto para viajes cortos. Confirmacion inmediata y cambios sencillos desde el panel.",
    rating: 5,
    icon: Compass,
  },
  {
    name: "Lucia S.",
    route: "Quito -> Buenos Aires",
    comment:
      "Viaje con mi familia y todo fue muy fluido. Buena experiencia de principio a fin.",
    rating: 5,
    icon: MapPin,
  },
  {
    name: "Aarav M.",
    route: "Delhi -> Dubai",
    comment:
      "Comparar paquetes fue facil y los precios estuvieron muy competitivos. Lo recomiendo.",
    rating: 5,
    icon: Globe2,
  },
  {
    name: "Paola G.",
    route: "Santiago -> Miami",
    comment:
      "Me encanto la atencion. Hubo una duda de equipaje y lo resolvieron antes del check-in.",
    rating: 5,
    icon: PlaneTakeoff,
  },
  {
    name: "Kevin L.",
    route: "New York -> Tokyo",
    comment:
      "Interfaz limpia, filtros utiles y recomendaciones acertadas para mi viaje de negocios.",
    rating: 5,
    icon: Compass,
  },
  {
    name: "Nadia H.",
    route: "Paris -> Lisbon",
    comment:
      "Compre vuelo y hotel en minutos. Todo bien integrado y sin pasos innecesarios.",
    rating: 5,
    icon: MapPin,
  },
  {
    name: "Ricardo V.",
    route: "Monterrey -> Madrid",
    comment:
      "Muy buena opcion para viajeros frecuentes. Las alertas de precio si ayudan bastante.",
    rating: 5,
    icon: Globe2,
  },
  {
    name: "Fernanda C.",
    route: "Sao Paulo -> Lima",
    comment:
      "Todo correcto, desde la compra hasta la emision. La plataforma transmite confianza.",
    rating: 5,
    icon: PlaneTakeoff,
  },
];

export function HomeChannelsSection() {
  const firstTrackRef = useRef<HTMLDivElement | null>(null);
  const secondTrackRef = useRef<HTMLDivElement | null>(null);

  const firstColumnBase = useMemo(() => reviews.filter((_, i) => i % 2 === 0), []);
  const secondColumnBase = useMemo(() => reviews.filter((_, i) => i % 2 !== 0), []);

  const firstColumnItems = useMemo(() => [...firstColumnBase, ...firstColumnBase], [firstColumnBase]);
  const secondColumnItems = useMemo(() => [...secondColumnBase, ...secondColumnBase], [secondColumnBase]);

  useEffect(() => {
    const firstTrack = firstTrackRef.current;
    const secondTrack = secondTrackRef.current;
    if (!firstTrack || !secondTrack) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let firstDistance = 0;
    let secondDistance = 0;
    let firstY = 0;
    let secondY = -120;

    const recalc = () => {
      firstDistance = firstTrack.scrollHeight / 2;
      secondDistance = secondTrack.scrollHeight / 2;

      if (!firstDistance || !secondDistance) return;

      firstY = 0;
      secondY = -Math.min(120, secondDistance * 0.25);

      gsap.set(firstTrack, { y: firstY, force3D: true });
      gsap.set(secondTrack, { y: secondY, force3D: true });
    };

    recalc();

    const update = () => {
      if (!firstDistance || !secondDistance) return;

      const ratio = gsap.ticker.deltaRatio();
      firstY -= 0.95 * ratio;
      secondY -= 0.72 * ratio;

      if (Math.abs(firstY) >= firstDistance) firstY = 0;
      if (Math.abs(secondY) >= secondDistance) secondY = 0;

      gsap.set(firstTrack, { y: firstY });
      gsap.set(secondTrack, { y: secondY });
    };

    gsap.ticker.add(update);

    const resizeObserver = new ResizeObserver(() => {
      recalc();
    });

    resizeObserver.observe(firstTrack);
    resizeObserver.observe(secondTrack);

    return () => {
      gsap.ticker.remove(update);
      resizeObserver.disconnect();
      gsap.set([firstTrack, secondTrack], { clearProps: "transform" });
    };
  }, []);

  return (
    <section className="mt-10 rounded-[10px] bg-white/45 p-3 sm:p-4">
      <div className="overflow-hidden rounded-[10px] bg-[#ececec]">
        <div className="grid lg:grid-cols-12">
          <div className="p-7 lg:col-span-6 lg:p-8">
            <h2 className="max-w-[620px] text-[58px] font-medium leading-[0.95] tracking-tight text-[#0E1320]">
              What Our Travelers Say
            </h2>

            <p className="mt-5 max-w-[640px] text-[19px] leading-[1.55] text-[#0E1320]/62">
              Opiniones reales de turistas y viajeros frecuentes que reservan vuelos,
              hoteles y paquetes con nosotros. Calidad, soporte y confianza en cada viaje.
            </p>

            <div className="mt-8 flex items-center gap-3 text-[#0E1320]">
              <div className="rounded-[10px] bg-white px-4 py-2 text-[14px] font-semibold">
                Google Reviews 4.9/5
              </div>
              <div className="flex items-center gap-1 text-[#f5b301]">
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
                <Star className="h-4 w-4 fill-current" />
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <button className="rounded-[10px] border border-black/60 px-6 py-3 text-[14px] font-medium text-black/75">
                TOURISTS
              </button>
              <button className="rounded-[10px] border border-black/60 px-6 py-3 text-[14px] font-medium text-black/75">
                FAMILIES
              </button>
              <button className="rounded-[10px] border border-black/60 px-6 py-3 text-[14px] font-medium text-black/75">
                BUSINESS
              </button>
            </div>
          </div>

          <div className="border-t border-black/10 p-3 lg:col-span-6 lg:border-t-0 lg:border-l lg:border-black/10 lg:p-4">
            <div className="grid h-[620px] grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="overflow-hidden">
                <div ref={firstTrackRef} className="space-y-4 will-change-transform">
                  {firstColumnItems.map((review, index) => {
                    const Icon = review.icon;

                    return (
                      <article
                        key={`${review.name}-left-${index}`}
                        className="rounded-[14px] bg-[#e8e8e8] px-5 py-5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1925AA]/10 text-[#1925AA]">
                              <Icon className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="text-[16px] font-semibold text-[#111111]">{review.name}</p>
                              <p className="text-[13px] text-[#111111]/58">{review.route}</p>
                            </div>
                          </div>
                          <span className="rounded-[8px] bg-white px-2 py-1 text-[12px] font-semibold text-[#4285F4]">
                            Google
                          </span>
                        </div>

                        <div className="mt-3 flex items-center gap-1 text-[#f5b301]">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>

                        <p className="mt-3 text-[16px] leading-[1.45] text-[#111111]/70">{review.comment}</p>

                        <div className="mt-4 flex items-center gap-2 text-[12px] font-medium text-[#111111]/58">
                          <BadgeCheck className="h-4 w-4 text-[#1a73e8]" />
                          Verified traveler
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              <div className="overflow-hidden">
                <div ref={secondTrackRef} className="space-y-4 will-change-transform">
                  {secondColumnItems.map((review, index) => {
                    const Icon = review.icon;

                    return (
                      <article
                        key={`${review.name}-right-${index}`}
                        className="rounded-[14px] bg-[#e8e8e8] px-5 py-5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1925AA]/10 text-[#1925AA]">
                              <Icon className="h-5 w-5" />
                            </div>
                            <div>
                              <p className="text-[16px] font-semibold text-[#111111]">{review.name}</p>
                              <p className="text-[13px] text-[#111111]/58">{review.route}</p>
                            </div>
                          </div>
                          <span className="rounded-[8px] bg-white px-2 py-1 text-[12px] font-semibold text-[#4285F4]">
                            Google
                          </span>
                        </div>

                        <div className="mt-3 flex items-center gap-1 text-[#f5b301]">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>

                        <p className="mt-3 text-[16px] leading-[1.45] text-[#111111]/70">{review.comment}</p>

                        <div className="mt-4 flex items-center gap-2 text-[12px] font-medium text-[#111111]/58">
                          <BadgeCheck className="h-4 w-4 text-[#1a73e8]" />
                          Verified traveler
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
