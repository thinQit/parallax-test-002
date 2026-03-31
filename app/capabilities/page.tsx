export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroLamp from "@/components/ReactBitsHeroLamp";
import FeaturesCards3D from "@/components/FeaturesCards3D";
import Divider from "@/components/Divider";

export default function CapabilitiesPage() {
  return (
    <main className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroLamp
          headline="Capabilities"
          subheadline="A quick overview of what we do, how we work, and what you can expect from a Lumina engagement."
          primaryCta={{ label: "Download PDF", href: "/lumina-studios-capabilities.pdf" }}
          secondaryCta={{ label: "Contact", href: "/contact" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576887/site-images/corporate/16553906.jpg"
        />
      </AnimatedContent>
      <Divider />
      <AnimatedContent className="py-28 md:py-36 animate-fade-in-up">
        <FeaturesCards3D
          title="What’s inside"
          subtitle="Services, process, sample timelines, and how we scope projects."
          features={[
            { icon: "Briefcase", title: "Service overview", description: "Identity, web, systems, and motion." },
            { icon: "DollarSign", title: "Engagement models", description: "Starting budgets and scope ranges." },
            { icon: "Route", title: "Process", description: "Discovery to direction, design, build, and launch." },
          ]}
        />
      </AnimatedContent>
    </main>
  );
}
