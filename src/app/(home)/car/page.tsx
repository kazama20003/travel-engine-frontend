import Image from "next/image";
import { BriefcaseBusiness, CarFront, Snowflake, Users } from "lucide-react";

type CabResult = {
  id: string;
  image: string;
  name: string;
  type: string;
  seats: string;
  bags: string;
  ac: string;
  kmsInfo: string;
  extraFareInfo: string;
  price: string;
  gstInfo: string;
};

const cabImages = [
  "https://images.unsplash.com/photo-1549399542-7e82138bc3f8?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop",
];

const cabResults: CabResult[] = cabImages.map((image, index) => ({
  id: `cab-${index + 1}`,
  image,
  name: "Dzire, Etios Or Similar",
  type: "Sedan",
  seats: "4 Seater",
  bags: "2 Luggage Bags",
  ac: "AC",
  kmsInfo: "1174 Kms included",
  extraFareInfo: "Extra fare Rs 11.55/km after 1174 Kms",
  price: "Rs 14,347",
  gstInfo: "inclusive of GST",
}));

export default function CarPage() {
  return (
    <section className="mt-3 space-y-4">
      <div className="rounded-[14px] bg-card px-5 py-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]">
        <p className="text-[20px] font-semibold text-foreground">Available Cabs</p>
        <p className="text-[14px] text-muted-foreground">
          Choose the best outstation cab for your route and budget
        </p>
      </div>

      <div className="space-y-4">
        {cabResults.map((cab) => (
          <article key={cab.id} className="rounded-[14px] bg-card p-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]">
            <div className="grid items-start gap-4 md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)_auto]">
              <div className="relative overflow-hidden rounded-[12px]">
                <Image
                  src={cab.image}
                  alt={cab.name}
                  width={1200}
                  height={800}
                  className="h-[170px] w-full object-cover"
                />
              </div>

              <div>
                <p className="text-[24px] leading-[1.2] font-semibold text-foreground">{cab.name}</p>
                <p className="mt-1 text-[15px] font-medium text-muted-foreground">{cab.type}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-[8px] bg-background px-2.5 py-1 text-[12px] font-medium text-foreground">
                    <Users className="h-3.5 w-3.5 text-primary" />
                    {cab.seats}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-[8px] bg-background px-2.5 py-1 text-[12px] font-medium text-foreground">
                    <BriefcaseBusiness className="h-3.5 w-3.5 text-primary" />
                    {cab.bags}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-[8px] bg-background px-2.5 py-1 text-[12px] font-medium text-foreground">
                    <Snowflake className="h-3.5 w-3.5 text-primary" />
                    {cab.ac}
                  </span>
                </div>

                <p className="mt-3 text-[13px] text-muted-foreground">
                  <span className="font-medium text-foreground">{cab.kmsInfo}</span>
                  <span> | </span>
                  <span>{cab.extraFareInfo}</span>
                  <button className="ml-1 font-semibold text-primary hover:opacity-80">Cab details</button>
                </p>
              </div>

              <div className="min-w-[185px] md:justify-self-start lg:justify-self-end lg:text-right">
                <p className="text-[30px] leading-none font-bold text-primary">{cab.price}</p>
                <p className="mt-1 text-[14px] font-medium text-muted-foreground">{cab.gstInfo}</p>
                <button className="mt-3 rounded-[10px] bg-primary px-5 py-2.5 text-[13px] font-semibold text-primary-foreground hover:opacity-90">
                  Book Now
                </button>
              </div>
            </div>

            <div className="mt-4 border-t border-border pt-3">
              <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
                <CarFront className="h-3.5 w-3.5 text-[#D1422F]" />
                Verified vendor with instant confirmation support
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
