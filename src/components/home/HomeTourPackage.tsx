import Image from "next/image";
import { MapPin } from "lucide-react";

type TourItem = {
  city: string;
  image: string;
};

const tourItems: TourItem[] = [
  {
    city: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    city: "Delhi",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop",
  },
  {
    city: "Bangalore",
    image:
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=1200&auto=format&fit=crop",
  },
  {
    city: "Srinagar",
    image:
      "https://images.unsplash.com/photo-1594387295585-55cb8284f0f2?q=80&w=1200&auto=format&fit=crop",
  },
];

export function HomeTourPackage() {
  return (
    <section className="mt-10 rounded-[10px] bg-white/45 px-5 py-7 sm:px-6 sm:py-8 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[34px] font-semibold tracking-tight text-[#0E1320] sm:text-[42px]">
          Tour Package
        </h2>
        <button className="rounded-[10px] bg-[#1925AA] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:opacity-90">
          View More
        </button>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {tourItems.map((item) => (
          <article
            key={item.city}
            className="overflow-hidden rounded-[10px] bg-white/35 p-3 transition duration-300 hover:-translate-y-1"
          >
            <div className="h-[190px] overflow-hidden rounded-[8px] bg-[#dcdcdc]">
              <Image
                src={item.image}
                alt={`${item.city} tour package`}
                width={1200}
                height={700}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-3 flex items-center gap-2 text-[#0E1320]">
              <MapPin className="h-4 w-4 text-[#1925AA]" />
              <p className="text-[28px] font-semibold tracking-tight">{item.city}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
