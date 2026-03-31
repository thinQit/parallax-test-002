"use client";

import { Spotlight } from "@/components/ui/backgrounds/spotlight";
import { GradientText } from "@/components/ui/text/gradient-text";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface HeroLampProps {
  headline: string;
  highlightText?: string;
  subheadline?: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export default function HeroLamp({
  headline = "Portfolio for Modern Digital Products",
  highlightText = "Minimal by Design",
  subheadline = "I help startups and teams craft refined interfaces, scalable design systems, and high-performing web experiences.",
  primaryCta = { label: "View Projects", href: "#projects" },
  secondaryCta = { label: "Start a Project", href: "#contact" },
}: Partial<HeroLampProps>) {
  return (
    <section className="relative flex min-h-[700px] flex-col items-center justify-center overflow-hidden bg-background">
      <Spotlight className="top-0 left-1/2 -translate-x-1/2" fill="var(--primary)" />
      <div className="absolute top-[15%] left-1/2 h-[200px] w-[600px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
        className="animate-fade-in-up mt-8 py-4 text-center text-4xl font-medium tracking-tight md:text-7xl"
      >
        <span className="bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">{headline}</span>
        {highlightText && (
          <>
            <br />
            <GradientText colors={["#a855f7", "#ec4899", "#c084fc", "#f0abfc", "#d946ef"]}>{highlightText}</GradientText>
          </>
        )}
      </motion.h1>
      {subheadline && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-4 max-w-2xl px-4 text-center text-lg text-muted-foreground"
        >
          {subheadline}
        </motion.p>
      )}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
      >
        <Button size="lg" className="rounded-lg px-8 py-6 text-lg transition-all duration-200 hover:scale-105" asChild>
          <a href={primaryCta?.href || "#"}>{primaryCta?.label || ""}</a>
        </Button>
        {secondaryCta && (
          <Button
            variant="outline"
            size="lg"
            className="rounded-lg border-border px-8 py-6 text-lg text-foreground transition-all duration-200 hover:scale-105"
            asChild
          >
            <a href={secondaryCta.href}>{secondaryCta.label}</a>
          </Button>
        )}
      </motion.div>
    </section>
  );
}
