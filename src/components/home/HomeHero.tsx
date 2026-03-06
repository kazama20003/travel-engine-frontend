"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Bus,
  CalendarDays,
  Car,
  Clock3,
  Hotel,
  MapPin,
  Play,
  Plane,
  Search,
  Umbrella,
  Users,
} from "lucide-react";

type TravelTabKey = "flights" | "hotels" | "holidays" | "bus" | "cab";

type HeroField = {
  label: string;
  value: string;
  icon: typeof MapPin | typeof CalendarDays | typeof Clock3;
};

type HeroCounter = {
  label: string;
  value: string;
};

type HeroTabConfig = {
  label: string;
  icon: typeof Plane;
  headline: string;
  tripModes: string[];
  fields: HeroField[];
  counters: HeroCounter[];
  optionsText: string;
  searchText: string;
};

const travelTypes: Array<{ key: TravelTabKey; config: HeroTabConfig }> = [
  {
    key: "flights",
    config: {
      label: "Flights",
      icon: Plane,
      headline: "Book Domestic & International Flights",
      tripModes: ["One Way", "Round Trip", "Multi City"],
      fields: [
        { label: "From", value: "City or Airport", icon: MapPin },
        { label: "To", value: "City or Airport", icon: MapPin },
        { label: "Departure", value: "Select Departure date", icon: CalendarDays },
        { label: "Return", value: "Select Return Date", icon: CalendarDays },
      ],
      counters: [
        { label: "Adults 12 + Yrs", value: "0" },
        { label: "Children 2 - 12 Yrs", value: "0" },
        { label: "Infants 0 - 2 Yrs", value: "0" },
      ],
      optionsText: "Show More Options ( Preferred Airline , Class)",
      searchText: "Search Flights",
    },
  },
  {
    key: "hotels",
    config: {
      label: "Hotels",
      icon: Hotel,
      headline: "Find Top Hotels at the Best Price",
      tripModes: ["Night Stay", "Weekend", "Business"],
      fields: [
        { label: "Destination", value: "City, Hotel or Area", icon: MapPin },
        { label: "Property", value: "Hotel, Resort or Apartment", icon: MapPin },
        { label: "Check In", value: "Select Check In date", icon: CalendarDays },
        { label: "Check Out", value: "Select Check Out date", icon: CalendarDays },
      ],
      counters: [
        { label: "Adults", value: "2" },
        { label: "Children", value: "0" },
        { label: "Rooms", value: "1" },
      ],
      optionsText: "Show More Options ( Meal Plan , Free Cancellation)",
      searchText: "Search Hotels",
    },
  },
  {
    key: "holidays",
    config: {
      label: "Holidays",
      icon: Umbrella,
      headline: "Choose Curated Holiday Packages",
      tripModes: ["Family", "Couple", "Adventure"],
      fields: [
        { label: "From", value: "Departure City", icon: MapPin },
        { label: "To", value: "Holiday Destination", icon: MapPin },
        { label: "Departure", value: "Select Travel Date", icon: CalendarDays },
        { label: "Duration", value: "Select Trip Duration", icon: Clock3 },
      ],
      counters: [
        { label: "Adults", value: "2" },
        { label: "Children", value: "0" },
        { label: "Rooms", value: "1" },
      ],
      optionsText: "Show More Options ( Budget , Theme)",
      searchText: "Search Holidays",
    },
  },
  {
    key: "bus",
    config: {
      label: "Bus",
      icon: Bus,
      headline: "Book Bus Tickets Across Cities",
      tripModes: ["One Way", "Round Trip", "Sleeper"],
      fields: [
        { label: "From", value: "Boarding City", icon: MapPin },
        { label: "To", value: "Dropping City", icon: MapPin },
        { label: "Journey Date", value: "Select Journey Date", icon: CalendarDays },
        { label: "Return Date", value: "Select Return Date", icon: CalendarDays },
      ],
      counters: [
        { label: "Adults", value: "1" },
        { label: "Children", value: "0" },
        { label: "Seats", value: "1" },
      ],
      optionsText: "Show More Options ( AC , Seater/Sleeper)",
      searchText: "Search Bus",
    },
  },
  {
    key: "cab",
    config: {
      label: "Cab",
      icon: Car,
      headline: "Book Local and Outstation Cabs",
      tripModes: ["Airport", "Outstation", "Hourly"],
      fields: [
        { label: "Pickup", value: "Pickup Location", icon: MapPin },
        { label: "Drop", value: "Drop Location", icon: MapPin },
        { label: "Pickup Date", value: "Select Pickup Date", icon: CalendarDays },
        { label: "Pickup Time", value: "Select Pickup Time", icon: Clock3 },
      ],
      counters: [
        { label: "Passengers", value: "1" },
        { label: "Bags", value: "0" },
        { label: "Cars", value: "1" },
      ],
      optionsText: "Show More Options ( SUV , Sedan , Hatchback)",
      searchText: "Search Cab",
    },
  },
];

const videoCards = [
  {
    title: "How to Find the Best Deals",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Tips for Your Next Trip",
    image:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=1200&auto=format&fit=crop",
  },
];

export function HomeHero() {
  const [activeTab, setActiveTab] = useState<TravelTabKey>("flights");
  const [activeTripByTab, setActiveTripByTab] = useState<Record<TravelTabKey, string>>({
    flights: "One Way",
    hotels: "Night Stay",
    holidays: "Family",
    bus: "One Way",
    cab: "Airport",
  });

  const currentTab = travelTypes.find((tab) => tab.key === activeTab)?.config ?? travelTypes[0].config;
  const activeTripMode = activeTripByTab[activeTab] ?? currentTab.tripModes[0];

  return (
    <section className="mt-2 w-full overflow-hidden rounded-[8px] home-hero-surface px-6 py-12 sm:px-8 sm:py-14 lg:min-h-[760px] lg:px-10 lg:py-12">
      <div className="grid h-full grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <div className="w-full rounded-[18px] home-filter-panel p-4 shadow-[0_18px_44px_rgba(14,19,32,0.18)] sm:p-5 lg:p-6">
            <div className="mb-3 flex items-center justify-between rounded-[12px] home-filter-top px-3 py-2">
              <p className="home-filter-title text-[12px] font-semibold tracking-[0.03em]">
                {currentTab.label.toUpperCase()} FINDER
              </p>
              <span className="home-filter-live rounded-full px-2.5 py-1 text-[10px] font-semibold">
                LIVE
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {travelTypes.map((item) => (
                <button
                  type="button"
                  key={item.key}
                  onClick={() => setActiveTab(item.key)}
                  className={`home-filter-tab inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[12px] font-semibold transition ${
                    activeTab === item.key ? "home-filter-tab-active" : ""
                  }`}
                >
                  <item.config.icon className="h-3.5 w-3.5" />
                  {item.config.label}
                </button>
              ))}
            </div>

            <p className="mt-4 home-filter-heading text-[17px] font-semibold">{currentTab.headline}</p>

            <div className="mt-3 flex flex-wrap gap-2">
              {currentTab.tripModes.map((trip) => (
                <button
                  type="button"
                  key={trip}
                  onClick={() =>
                    setActiveTripByTab((prev) => ({
                      ...prev,
                      [activeTab]: trip,
                    }))
                  }
                  className={`home-filter-mode rounded-[8px] px-3 py-1.5 text-[12px] font-semibold transition ${
                    activeTripMode === trip ? "home-filter-mode-active" : ""
                  }`}
                >
                  {trip}
                </button>
              ))}
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {currentTab.fields.map((field) => (
                <div key={field.label} className="rounded-[10px] home-filter-field p-3">
                  <p className="inline-flex items-center gap-1 home-filter-field-label text-[11px] font-semibold">
                    <field.icon className="h-3.5 w-3.5" />
                    {field.label}
                  </p>
                  <p className="mt-1 home-filter-field-value text-[13px]">{field.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {currentTab.counters.map((counter) => (
                <div key={counter.label} className="rounded-[10px] home-filter-count p-3 text-center">
                  <p className="inline-flex items-center justify-center gap-1 home-filter-field-label text-[10px] font-semibold">
                    <Users className="h-3 w-3" />
                    {counter.label}
                  </p>
                  <p className="mt-1 home-filter-count-value text-[18px] font-semibold">{counter.value}</p>
                </div>
              ))}
            </div>

            <p className="mt-3 home-filter-options text-[12px] font-medium">{currentTab.optionsText}</p>

            <button className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-[10px] home-filter-search py-3 text-[13px] font-semibold transition hover:opacity-90">
              <Search className="h-4 w-4" />
              {currentTab.searchText}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="space-y-4">
            {videoCards.map((card) => (
              <article key={card.title} className="relative overflow-hidden rounded-[16px] shadow-lg">
                <Image
                  src={card.image}
                  alt={card.title}
                  width={1200}
                  height={800}
                  className="h-[205px] w-full object-cover"
                />
                <button className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full home-hero-video-play transition hover:scale-[1.04]">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
