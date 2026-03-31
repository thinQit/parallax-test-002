export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroLamp from "@/components/ReactBitsHeroLamp";
import ProjectGrid from "@/components/ProjectGrid";
import CTASection from "@/components/CTASection";
import Divider from "@/components/Divider";

export default function WorkPage() {
  return (
    <main className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroLamp
          headline="Work that stays quiet—and gets remembered."
          subheadline="Explore case studies across brand identity, web design, motion, and design systems."
          primaryCta={{ label: "Filter Projects", href: "#work-grid" }}
          secondaryCta={{ label: "Start a Project", href: "/contact" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576885/site-images/corporate/1181651.jpg"
        />
      </AnimatedContent>
      <Divider />
      <AnimatedContent id="work-grid" className="py-28 md:py-36 animate-fade-in-up">
        <ProjectGrid />
      </AnimatedContent>
      <AnimatedContent className="py-28 md:py-36 bg-muted/40 animate-fade-in-up">
        <CTASection />
      </AnimatedContent>
    </main>
  );
}
