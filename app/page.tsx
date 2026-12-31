import { HomeScreen } from "@/components/ios/HomeScreen";
import { Desktop } from "@/components/system/Desktop";
import { Dock } from "@/components/system/Dock";
import { MenuBar } from "@/components/system/MenuBar";
import { Overlays } from "@/components/system/Overlays";
import { Wallpaper } from "@/components/system/Wallpaper";
import { WindowLayer } from "@/components/system/WindowLayer";
import { GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL, PRICING, TELEGRAM_URL } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ilgiz Satkynov",
  jobTitle: "Web Designer & Developer",
  url: SITE_URL,
  image: `${SITE_URL}/ilgiz.webp`,
  makesOffer: PRICING.filter((p) => p.amount).map((p) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: p.label },
    priceSpecification: { "@type": "PriceSpecification", minPrice: p.amount, priceCurrency: "USD" },
  })),
  sameAs: [LINKEDIN_URL, GITHUB_URL, INSTAGRAM_URL, TELEGRAM_URL],
};

export default function Home() {
  return (
    <main className="relative isolate h-dvh w-full overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
      <Wallpaper />
      <MenuBar />
      <Desktop />
      <HomeScreen />
      <WindowLayer />
      <Dock />
      <Overlays />
    </main>
  );
}
