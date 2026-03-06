import Image from "next/image";
import {
  CalendarDays,
  Car,
  Hotel,
  Plane,
  SlidersHorizontal,
  Star,
  Utensils,
} from "lucide-react";

type FilterGroup = {
  title: string;
  options: string[];
};

type HolidayPackage = {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  included: string[];
  price: string;
  priceNote: string;
};

const filterGroups: FilterGroup[] = [
  {
    title: "Trip Duration",
    options: ["Up To 3 Nights", "4 - 6 Nights", "7 - 10 Nights", "11 - 15 Nights"],
  },
  {
    title: "Hotel Category",
    options: ["5 Star", "4 Star", "Up To 3 Star"],
  },
  {
    title: "Travel Option",
    options: ["By Flight", "By Car", "By Bus", "Includes Sightseeing", "Includes Meals"],
  },
  {
    title: "Themes",
    options: [
      "Beach",
      "Honeymoon",
      "Luxury",
      "Cruise",
      "Hot & New",
      "Adventure",
      "Leisure",
      "Hill Station",
      "Group Tours",
    ],
  },
];

const holidayImages = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?q=80&w=1200&auto=format&fit=crop",
];

const packages: HolidayPackage[] = holidayImages.map((image, index) => ({
  id: `holiday-${index + 1}`,
  image,
  title: "2 Nights Kuala Lumpur & 3 Nights Bali",
  subtitle: "5 Nights 6 Days 2N Kuala Lumpur - 3N Bali",
  included: ["Hotels", "Flight", "Activities", "Transfer", "Visa"],
  price: "Rs 44,427",
  priceNote: "Price Per Person",
}));

function FilterBlock({ title, options }: FilterGroup) {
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

function SearchTile({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: typeof Plane | typeof CalendarDays;
}) {
  return (
    <div className="rounded-[10px] bg-background px-3 py-2.5">
      <p className="text-[11px] font-semibold text-muted-foreground">{label}</p>
      <p className="mt-1 inline-flex items-center gap-1.5 text-[14px] font-medium text-foreground">
        <Icon className="h-3.5 w-3.5 text-primary" />
        {value}
      </p>
    </div>
  );
}

function InclusionBadge({ label }: { label: string }) {
  const Icon =
    label === "Flight"
      ? Plane
      : label === "Transfer"
        ? Car
        : label === "Activities"
          ? Star
          : label === "Hotels"
            ? Hotel
            : Utensils;

  return (
    <span className="inline-flex items-center gap-1 rounded-[8px] bg-background px-2.5 py-1 text-[12px] font-medium text-foreground">
      <Icon className="h-3.5 w-3.5 text-primary" />
      {label}
    </span>
  );
}

export default function HolidaysPage() {
  return (
    <section className="mt-3">
      <div className="mb-4 rounded-[14px] bg-card p-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
          <SearchTile label="STARTING FROM" value="New Delhi" icon={Plane} />
          <SearchTile label="GOING TO" value="Bali" icon={Plane} />
          <SearchTile label="DURING" value="Anytime" icon={CalendarDays} />
          <button className="rounded-[10px] bg-primary px-5 py-3 text-[13px] font-semibold text-primary-foreground hover:opacity-90">
            Search
          </button>
        </div>
      </div>

      <div className="mb-4 rounded-[14px] bg-card px-5 py-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[20px] font-semibold text-foreground">188 of 188 Holidays</p>
            <p className="text-[14px] text-muted-foreground">Curated packages matching your travel plan</p>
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
            {filterGroups.map((group) => (
              <FilterBlock key={group.title} title={group.title} options={group.options} />
            ))}
          </div>
        </aside>

        <div className="space-y-4">
          {packages.map((pkg) => (
            <article key={pkg.id} className="rounded-[14px] bg-card p-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]">
              <div className="grid items-start gap-4 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[250px_minmax(0,1fr)_auto]">
                <div className="relative overflow-hidden rounded-[12px]">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    width={1200}
                    height={800}
                    className="h-[190px] w-full object-cover"
                  />
                </div>

                <div>
                  <p className="text-[23px] leading-[1.2] font-semibold text-foreground">{pkg.title}</p>
                  <p className="mt-2 text-[14px] font-medium text-muted-foreground">{pkg.subtitle}</p>

                  <p className="mt-3 text-[13px] font-semibold text-foreground">Included at this price</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {pkg.included.map((label) => (
                      <InclusionBadge key={label} label={label} />
                    ))}
                  </div>
                </div>

                <div className="min-w-[180px] md:justify-self-start lg:justify-self-end lg:text-right">
                  <p className="text-[28px] leading-none font-bold text-primary">{pkg.price}</p>
                  <p className="mt-1 text-[14px] font-medium text-muted-foreground">{pkg.priceNote}</p>
                  <button className="mt-3 rounded-[10px] bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground hover:opacity-90">
                    View Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
