export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroLamp from "@/components/ReactBitsHeroLamp";
import ContactForm from "@/components/ContactForm";
import Divider from "@/components/Divider";

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroLamp
          headline="Start a project"
          subheadline="Share your goals, timeline, and budget range. We’ll respond with next steps and a clear recommendation."
          primaryCta={{ label: "Jump to form", href: "#contact-form" }}
          secondaryCta={{ label: "Email us", href: "mailto:hello@luminastudios.design" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576909/site-images/corporate/1181638.jpg"
        />
      </AnimatedContent>
      <Divider />
      <AnimatedContent id="contact-form" className="py-28 md:py-36 animate-fade-in-up">
        <ContactForm
          headline="Project inquiry"
          subheadline="The more context you share, the better we can scope and schedule."
          contactInfo={[
            { icon: "Clock", label: "Response Time", value: "1–2 business days" },
            { icon: "MapPin", label: "Location", value: "Brooklyn, NY (remote-friendly)" },
            { icon: "Mail", label: "Email", value: "hello@luminastudios.design" },
          ]}
        />
      </AnimatedContent>
    </main>
  );
}
