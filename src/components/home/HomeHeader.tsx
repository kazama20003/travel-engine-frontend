import Link from "next/link";
import {
  Bus,
  Car,
  CircleUserRound,
  Headset,
  Hotel,
  House,
  Languages,
  Plane,
  PlaneTakeoff,
  Sparkles,
  Umbrella,
} from "lucide-react";
import { type ComponentType } from "react";

type MenuItem = {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
};

const topMenuItems: MenuItem[] = [
  { href: "#", label: "24/7 Support", icon: Headset },
  { href: "#", label: "Login or Create Account", icon: CircleUserRound },
  { href: "#", label: "Language", icon: Languages },
];

const mainMenuItems: MenuItem[] = [
  { href: "/", label: "Home", icon: House },
  { href: "/flights", label: "Flights", icon: Plane },
  { href: "/hotels", label: "Hotels", icon: Hotel },
  { href: "/bus", label: "Bus", icon: Bus },
  { href: "/car", label: "Car", icon: Car },
  { href: "/holidays", label: "Holidays", icon: Umbrella },
];

export function HomeHeader() {
  return (
    <>
      <header className="relative z-10">
        <div className="hidden items-center justify-between px-3 py-3 text-[13px] lg:flex home-header-top">
          <p className="flex items-center gap-2 font-medium">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Welcome to Travel Engine</span>
          </p>

          <nav className="flex items-center gap-6">
            {topMenuItems.map(({ href, label, icon: Icon }) => (
              <a key={label} href={href} className="flex items-center gap-2 hover:opacity-70">
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="sticky top-0 z-50 home-header-shell">
        <div className="flex items-center justify-between px-3 py-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border-[2px] home-header-logo-ring">
              <PlaneTakeoff className="h-4 w-4" />
            </div>
            <span className="text-[18px] font-semibold tracking-[0.02em] home-header-logo-text">
              TRAVEL ENGINE
            </span>
          </Link>

          <div className="hidden items-center gap-10 lg:flex">
            <nav className="flex items-center gap-8 text-[16px] font-medium home-header-nav">
              {mainMenuItems.map(({ href, label, icon: Icon }) => (
                href === "/" ? (
                  <Link key={label} href={href} className="flex items-center gap-2 hover:opacity-70">
                    <Icon className="h-4 w-4" />
                    <span>{label}</span>
                  </Link>
                ) : (
                  <a key={label} href={href} className="flex items-center gap-2 hover:opacity-70">
                    <Icon className="h-4 w-4" />
                    <span>{label}</span>
                  </a>
                )
              ))}
            </nav>

            <button className="rounded-[12px] home-header-cta px-6 py-4 text-[14px] font-semibold hover:opacity-90">
              Login / Entrar
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
