export const dynamic = 'force-dynamic';

import { AnimatedContent } from "@/components/ui/effects/animated-content";
import ReactBitsHeroLamp from "@/components/ReactBitsHeroLamp";
import Divider from "@/components/Divider";
import { Card } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <main className="bg-background text-foreground">
      <AnimatedContent className="animate-fade-in-up">
        <ReactBitsHeroLamp
          headline="Privacy policy"
          subheadline="A simple policy: we collect only what we need to respond to inquiries and improve the site."
          primaryCta={{ label: "Contact", href: "/contact" }}
          secondaryCta={{ label: "Home", href: "/" }}
          imageSrc="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771576857/site-images/corporate/1181408.jpg"
        />
      </AnimatedContent>
      <Divider />
      <section className="py-28 md:py-36">
        <div className="max-w-4xl mx-auto px-6 grid gap-6 animate-fade-in-up">
          <Card className="p-6 bg-card border-border">What we collect: name, email, and inquiry details.</Card>
          <Card className="p-6 bg-card border-border">How we use it: to respond, scope, and communicate.</Card>
          <Card className="p-6 bg-card border-border">Retention: retained for business records, removable on request.</Card>
          <Card className="p-6 bg-card border-border">Third parties: no data selling, aggregate analytics only.</Card>
        </div>
      </section>
    </main>
  );
}
