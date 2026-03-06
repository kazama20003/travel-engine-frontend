import { Clock3, PlaneTakeoff, ShieldCheck, SlidersHorizontal } from "lucide-react";

type FilterGroup = {
  title: string;
  options: string[];
};

type FlightResult = {
  id: string;
  departureTime: string;
  departureCity: string;
  duration: string;
  stop: string;
  arrivalTime: string;
  arrivalCity: string;
  oldPrice: string;
  newPrice: string;
  airline: string;
  policy: string;
  logoText: string;
  logoClassName: string;
};

const filterGroups: FilterGroup[] = [
  {
    title: "Stops",
    options: ["1 Stop", "1+ Stop"],
  },
  {
    title: "Departure from New Delhi",
    options: ["Before 6AM", "6AM - 12 Noon", "12 Noon - 6PM", "After 6PM"],
  },
  {
    title: "Arrival at Dublin",
    options: ["6AM - 12 Noon", "12 Noon - 6PM", "After 6PM"],
  },
  {
    title: "Airlines",
    options: ["Aer Lingus", "Aeroflot", "Air India", "British Airways", "Cathay Pacific"],
  },
];

const flights: FlightResult[] = [
  {
    id: "flight-1",
    departureTime: "10:00",
    departureCity: "New Delhi",
    duration: "6H :10M",
    stop: "1 STOP",
    arrivalTime: "07:30",
    arrivalCity: "Dublin",
    oldPrice: "Rs 49,363",
    newPrice: "Rs 44,427",
    airline: "Qatar Airways",
    policy: "Non Refundable",
    logoText: "QA",
    logoClassName: "bg-[#6D143A] text-white",
  },
  {
    id: "flight-2",
    departureTime: "10:00",
    departureCity: "New Delhi",
    duration: "6H :10M",
    stop: "1 STOP",
    arrivalTime: "07:30",
    arrivalCity: "Dublin",
    oldPrice: "Rs 49,363",
    newPrice: "Rs 44,427",
    airline: "British Airways",
    policy: "Non Refundable",
    logoText: "BA",
    logoClassName: "bg-[#1F3A93] text-white",
  },
  {
    id: "flight-3",
    departureTime: "10:00",
    departureCity: "New Delhi",
    duration: "6H :10M",
    stop: "1 STOP",
    arrivalTime: "07:30",
    arrivalCity: "Dublin",
    oldPrice: "Rs 49,363",
    newPrice: "Rs 44,427",
    airline: "Air India",
    policy: "Non Refundable",
    logoText: "AI",
    logoClassName: "bg-[#D1422F] text-white",
  },
  {
    id: "flight-4",
    departureTime: "10:00",
    departureCity: "New Delhi",
    duration: "6H :10M",
    stop: "1 STOP",
    arrivalTime: "07:30",
    arrivalCity: "Dublin",
    oldPrice: "Rs 49,363",
    newPrice: "Rs 44,427",
    airline: "Aer Lingus",
    policy: "Non Refundable",
    logoText: "AL",
    logoClassName: "bg-[#0F9D58] text-white",
  },
  {
    id: "flight-5",
    departureTime: "10:00",
    departureCity: "New Delhi",
    duration: "6H :10M",
    stop: "1 STOP",
    arrivalTime: "07:30",
    arrivalCity: "Dublin",
    oldPrice: "Rs 49,363",
    newPrice: "Rs 44,427",
    airline: "Cathay Pacific",
    policy: "Non Refundable",
    logoText: "CP",
    logoClassName: "bg-[#0B5A7A] text-white",
  },
];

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

export default function FlightsPage() {
  return (
    <section className="mt-3">
      <div className="mb-4 rounded-[14px] bg-card px-5 py-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[20px] font-semibold text-foreground">188 of 188 flights</p>
            <p className="text-[14px] text-muted-foreground">Best available fares for your selected route</p>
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
          {flights.map((flight) => (
            <article
              key={flight.id}
              className="rounded-[14px] bg-card p-4 shadow-[0_1px_0_rgba(14,19,32,0.08)]"
            >
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto] lg:items-center">
                <div>
                  <p className="text-[28px] leading-none font-semibold text-foreground">
                    {flight.departureTime}
                  </p>
                  <p className="mt-1 text-[15px] font-medium text-muted-foreground">{flight.departureCity}</p>
                </div>

                <div className="flex flex-col items-center">
                  <p className="text-[15px] font-semibold text-foreground">{flight.duration}</p>
                  <div className="mt-1 flex items-center gap-2 text-[12px] font-semibold text-muted-foreground">
                    <PlaneTakeoff className="h-3.5 w-3.5 text-primary" />
                    <span>{flight.stop}</span>
                  </div>
                </div>

                <div className="lg:text-right">
                  <p className="text-[28px] leading-none font-semibold text-foreground">{flight.arrivalTime}</p>
                  <p className="mt-1 text-[15px] font-medium text-muted-foreground">{flight.arrivalCity}</p>
                </div>

                <div className="lg:text-right">
                  <p className="text-[14px] text-muted-foreground line-through">{flight.oldPrice}</p>
                  <p className="text-[24px] leading-none font-bold text-primary">{flight.newPrice}</p>
                  <button className="mt-3 rounded-[10px] bg-primary px-4 py-2 text-[13px] font-semibold text-primary-foreground hover:opacity-90">
                    Book Now
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-[13px]">
                <div className="inline-flex items-center gap-2">
                  <span
                    className={`inline-flex h-7 min-w-7 items-center justify-center rounded-[8px] px-2 text-[11px] font-bold ${flight.logoClassName}`}
                  >
                    {flight.logoText}
                  </span>
                  <p className="font-semibold text-foreground">{flight.airline}</p>
                </div>

                <p className="inline-flex items-center gap-1 text-muted-foreground">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#D1422F]" />
                  {flight.policy}
                </p>

                <button className="inline-flex items-center gap-1 font-semibold text-primary hover:opacity-80">
                  <Clock3 className="h-3.5 w-3.5" />
                  Flight Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
