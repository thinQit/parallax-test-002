export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroLamp from "@/components/ReactBitsHeroLamp";
import FeaturesCards3D from "@/components/FeaturesCards3D";
import CTASection from "@/components/CTASection";
import Divider from "@/components/Divider";

export default function ServicesPage() {
  return (
    <main className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroLamp
          headline="Services that ship with taste—and structure."
          subheadline="We design brands and websites as systems: clear decisions, reusable components, and documentation your team can actually use."
          primaryCta={{ label: "See Packages", href: "#packages" }}
          secondaryCta={{ label: "Contact", href: "/contact" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576902/site-images/corporate/1181617.jpg"
        />
      </AnimatedContent>
      <Divider />
      <AnimatedContent id="packages" className="py-28 md:py-36 animate-fade-in-up">
        <FeaturesCards3D
          title="Engagements"
          subtitle="Transparent starting points for modern teams."
          features={[
            { icon: "Palette", title: "Identity Sprint", description: "From $6,500 • 2–4 weeks" },
            { icon: "Monitor", title: "Website Launch", description: "From $9,800 • 3–6 weeks" },
            { icon: "Component", title: "System Buildout", description: "From $7,500 • 3–5 weeks" },
          ]}
        />
      </AnimatedContent>
      <AnimatedContent className="py-28 md:py-36 bg-muted/40 animate-fade-in-up">
        <CTASection />
      </AnimatedContent>
    </main>
  );
}
