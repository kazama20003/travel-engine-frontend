import Image from "next/image";
import { Scissors } from "lucide-react";

type FlightDeal = {
  cardLabel: string;
  image: string;
  title: string;
  subtitle: string;
  code: string;
  validity: string;
};

const flightDeals: FlightDeal[] = [
  {
    cardLabel: "Tarjeta 1",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
    title: "Upto Rs.1650 Off",
    subtitle: "Flat Rs.800 Off+10% Supercash (up to Rs.1000)",
    code: "AFIND50",
    validity: "Valid till: 31 Mar, 2019",
  },
  {
    cardLabel: "Tarjeta 2",
    image:
      "https://images.unsplash.com/photo-1569629743817-70d8db6c323b?q=80&w=1200&auto=format&fit=crop",
    title: "Upto Rs.1650 Off",
    subtitle: "Flat Rs.800 Off+10% Supercash (up to Rs.1000)",
    code: "AFIND50",
    validity: "Valid till: 31 Mar, 2019",
  },
  {
    cardLabel: "Tarjeta 3",
    image:
      "https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?q=80&w=1200&auto=format&fit=crop",
    title: "Upto Rs.1650 Off",
    subtitle: "Flat Rs.800 Off+10% Supercash (up to Rs.1000)",
    code: "AFIND50",
    validity: "Valid till: 31 Mar, 2019",
  },
];

export function HomeEnforcementLayer() {
  return (
    <section className="mt-10 rounded-[10px] bg-white/45 px-5 py-7 sm:px-6 sm:py-8 lg:px-8">
      <h2 className="text-[34px] font-semibold tracking-tight text-[#0E1320] sm:text-[42px]">
        Best Flight
      </h2>

      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {flightDeals.map((deal) => (
          <article
            key={deal.cardLabel}
            className="relative rounded-[10px] bg-white/35 p-3 transition duration-300 hover:-translate-y-1"
          >
            <div className="h-[230px] overflow-hidden rounded-[8px] bg-[#dcdcdc]">
              <Image
                src={deal.image}
                alt={`${deal.cardLabel} offer`}
                width={1200}
                height={700}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mx-4 -mt-14 rounded-[8px] border border-white/50 bg-white/45 px-4 py-4 shadow-sm backdrop-blur-[1px]">
              <p className="text-[14px] font-medium text-[#6b6b6b]">{deal.cardLabel}</p>

              <h3 className="mt-1 text-[36px] font-semibold leading-none tracking-tight text-[#0A3D82] sm:text-[40px]">
                {deal.title}
              </h3>

              <p className="mt-2 text-[16px] text-[#5f5f5f]">{deal.subtitle}</p>

              <div className="mt-5 flex items-center gap-6">
                <div className="relative flex w-[150px] items-center justify-center border border-dashed border-[#2f4dd8] px-4 py-3">
                  <span className="text-[28px] font-medium text-[#6b6b6b]">{deal.code}</span>
                  <Scissors className="absolute -right-4 -top-3 h-7 w-7 text-[#2f4dd8]" />
                </div>
                <p className="text-[14px] text-[#6b6b6b]">{deal.validity}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
