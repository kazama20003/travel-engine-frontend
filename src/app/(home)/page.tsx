import { HomeAppDownloadSection } from "@/components/home/HomeAppDownloadSection";
import { HomeBlogSection } from "@/components/home/HomeBlogSection";
import { HomeChannelsSection } from "@/components/home/HomeChannelsSection";
import { HomeEnforcementLayer } from "@/components/home/HomeEnforcementLayer";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeInfiniteCarousel } from "@/components/home/HomeInfiniteCarousel";
import { HomeLeadersStrip } from "@/components/home/HomeLeadersStrip";
import { HomeTourPackage } from "@/components/home/HomeTourPackage";

export default function HomePage() {
  return (
     <>    
        <HomeHero />
        <HomeLeadersStrip />
        <HomeEnforcementLayer />
        <HomeTourPackage />
        <HomeBlogSection />
        <HomeInfiniteCarousel />
        <HomeChannelsSection />
        <HomeAppDownloadSection />
     </>
  );
}

