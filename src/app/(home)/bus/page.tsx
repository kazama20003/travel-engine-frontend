import {
  BusFront,
  CalendarDays,
  Clock3,
  MapPin,
  Route,
  SlidersHorizontal,
  Users,
} from "lucide-react";

type FilterGroup = {
  title: string;
  options: string[];
};

const filterGroups: FilterGroup[] = [
  {
    title: "Bus Types",
    options: ["AC Seater", "AC Sleeper", "Non-AC Seater", "Non-AC Sleeper"],
  },
  {
    title: "Travel Operators",
    options: [
      "H S India Tour and Tour",
      "Dhruv Travels",
      "Maheshwaram Travels",
      "Raj Shila Travels and Cargo",
      "Yolo Bus",
      "zingbus",
    ],
  },
  {
    title: "Pickup Time",
    options: [
      "Morning (6AM to 12PM)",
      "Afternoon (12PM - 6PM)",
      "Evening (6PM - 12AM)",
      "Night (12AM - 6AM)",
    ],
  },
  {
    title: "Drop Time",
    options: [
      "Morning (6AM to 12PM)",
      "Afternoon (12PM - 6PM)",
      "Evening (6PM - 12AM)",
      "Night (12AM - 6AM)",
    ],
  },
  {
    title: "Pickup Points",
    options: ["Akshardham", "ISBT", "Shaheen Bagh", "Others"],
  },
  {
    title: "Drop Points",
    options: ["Kanpur", "Noida", "Lucknow", "Others"],
  },
];

const buses = Array.from({ length: 8 }, (_, index) => ({
  id: `bus-${index + 1}`,
  departureTime: "10:00",
  departureCity: "New Delhi",
  duration: "6H :10M",
  stops: "2 STOP",
  arrivalTime: "07:30",
  arrivalCity: "Kanpur, UP",
  oldPrice: "Rs 999",
  newPrice: "Rs 699",
  seatsLeft: "36 Seats Left",
  operator: "Blueworld tourist private limited",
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

function SearchField({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: typeof MapPin | typeof CalendarDays | typeof Users;
}) {
  return (
    <div className="rounded-[10px] bg-background px-3 py-2.5">
      <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
        <Icon className="h-3.5 w-3.5 text-primary" />
        {label}
      </p>
      <p className="mt-1 text-[14px] font-medium text-foreground">{value}</p>
    </div>
  );
}

export default function BusPage() {
  return (
    <section className="mt-3">
      <div className="mb-4 rounded-[14px] bg-card p-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
          <SearchField label="From" value="Delhi" icon={MapPin} />
          <SearchField label="To" value="Kanpur, Uttar Pradesh" icon={MapPin} />
          <SearchField label="Depart" value="05/07/2019" icon={CalendarDays} />
          <SearchField label="PASSENGERS" value="1+ Adult" icon={Users} />
          <button className="rounded-[10px] bg-primary px-5 py-3 text-[13px] font-semibold text-primary-foreground hover:opacity-90">
            Search
          </button>
        </div>
      </div>

      <div className="mb-4 rounded-[14px] bg-card px-5 py-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[20px] font-semibold text-foreground">188 of 188 Bus</p>
            <p className="text-[14px] text-muted-foreground">Top bus options available for your route</p>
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
            <p className="text-[15px] font-semibold text-foreground">Price: Rs 1000 - Rs 6000</p>
            <div className="mt-3 h-2 rounded-full bg-border">
              <div className="h-2 w-2/3 rounded-full bg-primary" />
            </div>
          </div>

          <div className="space-y-5">
            {filterGroups.map((group) => (
              <FilterBlock key={group.title} title={group.title} options={group.options} />
            ))}
          </div>
        </aside>

        <div className="space-y-4">
          {buses.map((bus) => (
            <article key={bus.id} className="rounded-[14px] bg-card p-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]">
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto] lg:items-center">
                <div>
                  <p className="text-[28px] leading-none font-semibold text-foreground">{bus.departureTime}</p>
                  <p className="mt-1 text-[15px] font-medium text-muted-foreground">{bus.departureCity}</p>
                </div>

                <div className="flex flex-col items-center">
                  <p className="text-[15px] font-semibold text-foreground">{bus.duration}</p>
                  <div className="mt-1 inline-flex items-center gap-2 text-[12px] font-semibold text-muted-foreground">
                    <Route className="h-3.5 w-3.5 text-primary" />
                    <span>{bus.stops}</span>
                  </div>
                </div>

                <div className="lg:text-right">
                  <p className="text-[28px] leading-none font-semibold text-foreground">{bus.arrivalTime}</p>
                  <p className="mt-1 text-[15px] font-medium text-muted-foreground">{bus.arrivalCity}</p>
                </div>

                <div className="lg:text-right">
                  <p className="text-[14px] text-muted-foreground line-through">{bus.oldPrice}</p>
                  <p className="text-[24px] leading-none font-bold text-primary">{bus.newPrice}</p>
                  <p className="mt-1 text-[12px] font-semibold text-[#D1422F]">{bus.seatsLeft}</p>
                  <button className="mt-3 rounded-[10px] bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground hover:opacity-90">
                    Select Seat
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-[13px]">
                <div className="inline-flex items-center gap-2">
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-[8px] bg-[#1F3A93] px-2 text-[11px] font-bold text-white">
                    BW
                  </span>
                  <p className="font-semibold text-foreground">{bus.operator}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button className="inline-flex items-center gap-1 font-medium text-primary hover:opacity-80">
                    <Clock3 className="h-3.5 w-3.5" />
                    Policies
                  </button>
                  <button className="inline-flex items-center gap-1 font-medium text-primary hover:opacity-80">
                    <MapPin className="h-3.5 w-3.5" />
                    Pickups & Drops
                  </button>
                  <button className="inline-flex items-center gap-1 font-medium text-primary hover:opacity-80">
                    <BusFront className="h-3.5 w-3.5" />
                    +3 Amenities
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
