import { BadgeDollarSign, Headset } from "lucide-react";
import { type ComponentType } from "react";

type Feature = {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
};

const features: Feature[] = [
  {
    title: "BEST PRICE GUARANTEED",
    description: "Find a lower price? We'll refund you 100% of the difference.",
    icon: BadgeDollarSign,
  },
  {
    title: "24x7 SUPPORT",
    description: "We're always here for you - reach us 24 hours a day, 7 days a week.",
    icon: Headset,
  },
];

export function HomeLeadersStrip() {
  return (
    <section className="mt-10 pb-6">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-4 md:grid-cols-2">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
          <article
            key={feature.title}
            className="rounded-[10px] bg-white/45 px-7 py-7"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1925AA]/10 text-[#1925AA]">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-[26px] font-semibold tracking-tight text-black sm:text-[30px]">
              {feature.title}
            </h3>
            <p className="mt-3 max-w-[580px] text-[18px] leading-[1.45] text-black/70">
              {feature.description}
            </p>
          </article>
          );
        })}
      </div>
    </section>
  );
}
