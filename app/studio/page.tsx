export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroLamp from "@/components/ReactBitsHeroLamp";
import TeamGrid from "@/components/TeamGrid";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import CTASection from "@/components/CTASection";
import Divider from "@/components/Divider";

export default function StudioPage() {
  return (
    <main className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroLamp
          headline="A studio built for craft and momentum."
          subheadline="We’re a small team of senior designers and design engineers. Fewer meetings, faster decisions, better output."
          primaryCta={{ label: "Our Services", href: "/services" }}
          secondaryCta={{ label: "Contact", href: "/contact" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576881/site-images/corporate/11901335.jpg"
        />
      </AnimatedContent>
      <Divider />
      <AnimatedContent className="py-28 md:py-36 animate-fade-in-up">
        <TeamGrid
          headline="Team"
          subheadline="Senior, hands-on, and collaborative from kickoff to launch."
          members={[
            { name: "Mara Lin", title: "Creative Director", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577335/site-images/team-people/1181734.jpg", bio: "Identity systems and art direction." },
            { name: "Jonah Reyes", title: "Design Engineer", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577370/site-images/team-people/10375912.jpg", bio: "Component libraries and accessibility." },
            { name: "Elena Park", title: "Motion & Visual Designer", imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577327/site-images/team-people/12899112.jpg", bio: "Micro-interactions and launch visuals." },
          ]}
        />
      </AnimatedContent>
      <AnimatedContent className="py-28 md:py-36 bg-muted/40 animate-fade-in-up">
        <TestimonialsCarousel />
      </AnimatedContent>
      <AnimatedContent className="py-28 md:py-36 animate-fade-in-up">
        <CTASection />
      </AnimatedContent>
    </main>
  );
}
