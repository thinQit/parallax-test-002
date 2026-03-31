export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroLamp from "@/components/ReactBitsHeroLamp";
import GalleryLightbox from "@/components/GalleryLightbox";
import GalleryMasonry from "@/components/GalleryMasonry";
import Divider from "@/components/Divider";

export default function CaseStudyPage() {
  return (
    <main className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroLamp
          headline="Case study"
          subheadline="A closer look at goals, constraints, craft decisions, and measurable outcomes."
          primaryCta={{ label: "Next project", href: "/work" }}
          secondaryCta={{ label: "Start a project", href: "/contact" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576885/site-images/corporate/15465916.jpg"
        />
      </AnimatedContent>
      <Divider />
      <AnimatedContent className="py-28 md:py-36 animate-fade-in-up">
        <GalleryMasonry
          headline="Gallery"
          subheadline="Key screens and details from the build."
          images={[
            { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576897/site-images/corporate/10041267.jpg", alt: "Gallery 1" },
            { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576867/site-images/corporate/1181625.jpg", alt: "Gallery 2" },
            { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576911/site-images/corporate/1181610.jpg", alt: "Gallery 3" },
            { url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576897/site-images/corporate/10041273.jpg", alt: "Gallery 4" },
          ]}
        />
      </AnimatedContent>
      <AnimatedContent className="py-28 md:py-36 bg-muted/40 animate-fade-in-up">
        <GalleryLightbox />
      </AnimatedContent>
    </main>
  );
}
