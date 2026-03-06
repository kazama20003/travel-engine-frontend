import Image from "next/image";
import { BadgeCheck, Hotel, MapPin, SlidersHorizontal, Star, Wifi } from "lucide-react";

type FilterGroup = {
  title: string;
  options: string[];
};

const cityFilter: FilterGroup = {
  title: "City",
  options: [
    "Enfield",
    "Dun Laoghaire",
    "Tullamore",
    "Malahide",
    "An Muileann Gcearr",
    "Balbriggan",
    "Navan",
    "Portlaoise",
  ],
};

const facilityFilter: FilterGroup = {
  title: "Facility",
  options: [
    "Free Cancellation",
    "Free WiFi",
    "Kid-friendly buffet",
    "Newspapers",
    "Terrace",
    "Books, DVDs & music for kids",
    "On-site parking",
    "Dry cleaning",
    "Pool",
  ],
};

const hotelImages = [
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1455587734955-081b22074882?q=80&w=1200&auto=format&fit=crop",
];

const hotelResults = hotelImages.map((image, index) => ({
  id: `hotel-${index + 1}`,
  name: "Dublin Central Inn (formerly Dublin City Inn Talbot Street)",
  city: "Dublin",
  facilities: ["Free Cancellation", "Free WiFi"],
  price: "Rs 44,427",
  nights: "For 3 nights",
  image,
}));

function CheckboxBlock({ title, options }: FilterGroup) {
  return (
    <section className="border-t border-border pt-4 first:border-t-0 first:pt-0">
      <h3 className="text-[15px] font-semibold text-foreground">{title}</h3>
      <div className="mt-3 space-y-2.5">
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2.5 text-[14px] text-muted-foreground"
          >
            <input
              type="checkbox"
              className="h-4 w-4 rounded-[4px] border-border accent-primary"
              defaultChecked={option === options[0]}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

function StarRatingBlock() {
  return (
    <section className="border-t border-border pt-4">
      <h3 className="text-[15px] font-semibold text-foreground">Star Rating</h3>
      <div className="mt-3 space-y-2.5">
        {[5, 4, 3, 2, 1].map((rating) => (
          <label key={rating} className="flex cursor-pointer items-center gap-2.5 text-muted-foreground">
            <input
              type="checkbox"
              className="h-4 w-4 rounded-[4px] border-border accent-primary"
              defaultChecked={rating === 4}
            />
            <span className="inline-flex items-center gap-1">
              {Array.from({ length: rating }).map((_, index) => (
                <Star key={`${rating}-${index}`} className="h-3.5 w-3.5 fill-current text-[#D1422F]" />
              ))}
            </span>
          </label>
        ))}
      </div>
    </section>
  );
}

export default function HotelsPage() {
  return (
    <section className="mt-3">
      <div className="mb-4 rounded-[14px] bg-card px-5 py-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[20px] font-semibold text-foreground">188 of 188 Hotels</p>
            <p className="text-[14px] text-muted-foreground">Stay options selected for your destination search</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-[10px] border border-border bg-background px-3 py-2 text-[13px] font-semibold text-foreground">
            <SlidersHorizontal className="h-4 w-4" />
            Refine Results
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[310px_minmax(0,1fr)]">
        <aside className="h-fit rounded-[14px] bg-card p-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]">
          <div className="mb-5 rounded-[12px] bg-background p-3">
            <p className="text-[15px] font-semibold text-foreground">Price: Rs 3000 - Rs 30000</p>
            <div className="mt-3 h-2 rounded-full bg-border">
              <div className="h-2 w-3/4 rounded-full bg-primary" />
            </div>
          </div>

          <div className="space-y-5">
            <CheckboxBlock title={cityFilter.title} options={cityFilter.options} />
            <StarRatingBlock />
            <CheckboxBlock title={facilityFilter.title} options={facilityFilter.options} />
          </div>
        </aside>

        <div className="space-y-4">
          {hotelResults.map((hotel) => (
            <article
              key={hotel.id}
              className="rounded-[14px] bg-card p-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]"
            >
              <div className="grid items-start gap-4 md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[220px_minmax(0,1fr)_auto]">
                <div className="relative overflow-hidden rounded-[12px]">
                  <Image
                    src={hotel.image}
                    alt={hotel.name}
                    width={1200}
                    height={800}
                    className="h-[170px] w-full object-cover"
                  />
                </div>

                <div>
                  <p className="text-[22px] leading-[1.2] font-semibold text-foreground">{hotel.name}</p>

                  <p className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    {hotel.city}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {hotel.facilities.map((facility) => (
                      <span
                        key={facility}
                        className="inline-flex items-center gap-1 rounded-[8px] bg-background px-2.5 py-1 text-[12px] font-medium text-foreground"
                      >
                        {facility === "Free WiFi" ? (
                          <Wifi className="h-3.5 w-3.5 text-primary" />
                        ) : (
                          <BadgeCheck className="h-3.5 w-3.5 text-[#D1422F]" />
                        )}
                        {facility}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="min-w-[180px] md:justify-self-start lg:justify-self-end lg:text-right">
                  <p className="text-[26px] leading-none font-bold text-primary">{hotel.price}</p>
                  <p className="mt-1 text-[14px] font-medium text-muted-foreground">{hotel.nights}</p>
                  <button className="mt-3 rounded-[10px] bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground hover:opacity-90">
                    Book Now
                  </button>
                </div>
              </div>

              <div className="mt-4 border-t border-border pt-3">
                <p className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
                  <Hotel className="h-3.5 w-3.5 text-primary" />
                  Property verified and ready for instant confirmation
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
