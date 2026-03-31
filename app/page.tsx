export const dynamic = 'force-dynamic';

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroLamp from "@/components/ReactBitsHeroLamp";
import SectionHeader from "@/components/SectionHeader";
import ProjectGrid from "@/components/ProjectGrid";
import FeaturesCards3D from "@/components/FeaturesCards3D";
import SkillsGrid from "@/components/SkillsGrid";
import ClientLogosMarquee from "@/components/ClientLogosMarquee";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import TeamGrid from "@/components/TeamGrid";
import ContactForm from "@/components/ContactForm";
import Divider from "@/components/Divider";

export default function HomePage() {
  return (
    <main className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroLamp
          headline="Design systems and visuals that make brands feel inevitable."
          subheadline="Lumina Studios is a creative design agency crafting identity, web, and motion for teams that care about detail. Minimal, refined, and built to convert."
          primaryCta={{ label: "View Work", href: "#projects" }}
          secondaryCta={{ label: "Start a Project", href: "#contact" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576907/site-images/corporate/1251842.jpg"
        />
      </AnimatedContent>

      <Divider />

      <AnimatedContent className="py-28 md:py-36 animate-fade-in-up">
        <ProjectGrid />
      </AnimatedContent>

      <AnimatedContent className="py-28 md:py-36 bg-muted/40 animate-fade-in-up">
        <FeaturesCards3D
          badge="About Lumina"
          title="A small studio with senior taste."
          subtitle="We partner with teams who want fewer, better decisions—made fast, documented well, and executed with craft."
          features={[
            { icon: "Sparkles", title: "Clarity over clutter", description: "Every element earns its place." },
            { icon: "Layers", title: "Systems, not one-offs", description: "Reusable components and tokens for scale." },
            { icon: "Wand2", title: "Motion with restraint", description: "Depth and pacing without distraction." },
          ]}
        />
      </AnimatedContent>

      <AnimatedContent className="py-28 md:py-36 animate-fade-in-up">
        <SkillsGrid />
      </AnimatedContent>

      <AnimatedContent className="py-28 md:py-36 bg-muted/40 animate-fade-in-up">
        <ClientLogosMarquee />
      </AnimatedContent>

      <AnimatedContent className="py-28 md:py-36 animate-fade-in-up">
        <TestimonialsCarousel />
      </AnimatedContent>

      <AnimatedContent className="py-28 md:py-36 bg-muted/40 animate-fade-in-up">
        <TeamGrid
          headline="Team"
          subheadline="Senior, hands-on, and collaborative from kickoff to launch."
          members={[
            {
              name: "Mara Lin",
              title: "Creative Director",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577363/site-images/team-people/12903169.jpg",
              bio: "Brand systems, art direction, and editorial typography.",
            },
            {
              name: "Jonah Reyes",
              title: "Design Engineer",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577351/site-images/team-people/12903244.jpg",
              bio: "Bridges Figma to production with scalable UI systems.",
            },
            {
              name: "Elena Park",
              title: "Motion & Visual Designer",
              imageUrl: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577357/site-images/team-people/1181738.jpg",
              bio: "Cinematic micro-interactions and product storytelling.",
            },
          ]}
        />
      </AnimatedContent>

      <AnimatedContent id="contact" className="py-28 md:py-36 animate-fade-in-up">
        <ContactForm
          headline="Tell us what you’re building."
          subheadline="We take on a limited number of projects each month. Share your goals, timeline, and what great looks like."
          contactInfo={[
            { icon: "Mail", label: "Project inquiries", value: "hello@luminastudios.design" },
            { icon: "MapPin", label: "Studio", value: "Brooklyn, NY" },
            { icon: "Clock", label: "Availability", value: "Next opening: Apr 22" },
          ]}
        />
      </AnimatedContent>
    </main>
  );
}
