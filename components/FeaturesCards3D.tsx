"use client";

import React from "react";
import { Sparkles, Globe, Shield, Star, Zap, Heart, Briefcase, Layers, Palette, Monitor, DollarSign } from 'lucide-react';
import { TiltedCard } from "@/components/ui/effects/tilted-card";
import { AnimatedContent } from "@/components/ui/effects/animated-content";

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesCards3DProps {
  badge?: string;
  headline: string;
  subheadline?: string;
  features: Feature[];
}

const iconMap: Record<string, React.ElementType> = { Layers, Palette, Monitor, DollarSign, 
  Sparkles,
  Globe,
  Shield,
  Star,
  Zap,
  Heart,
  Briefcase,
};

export default function FeaturesCards3D({
  badge = "Core Services",
  headline = "How I Help Teams Ship Better Products",
  subheadline = "From strategy to execution, each engagement is focused on clarity, speed, and measurable impact.",
  features = [
    {
      icon: "Sparkles",
      title: "Product UX Design",
      description: "User-centered flows, wireframes, and polished interfaces that reduce friction and drive adoption.",
    },
    {
      icon: "Globe",
      title: "Web Experience Design",
      description: "High-performance marketing and portfolio websites with strong storytelling and conversion paths.",
    },
    {
      icon: "Shield",
      title: "Design Systems",
      description: "Scalable component libraries and visual standards that keep products consistent across teams.",
    },
  ],
}: Partial<FeaturesCards3DProps>) {
  return (
    <section className="py-28 md:py-36 bg-muted/50 border-y border-border/60">
      <div className="container mx-auto max-w-7xl px-4">
        <AnimatedContent animation="fadeUp" className="animate-fade-in-up">
          <div className="mx-auto max-w-2xl text-center">
            {badge && <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">{badge}</span>}
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">{headline}</h2>
            {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
          </div>
        </AnimatedContent>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map(function (feature, index) {
            const Icon = iconMap[feature.icon] || Star;
            return (
              <AnimatedContent key={index} animation="fadeUp" delay={index * 0.1}>
                <TiltedCard className="card-hover h-full rounded-xl border border-border/70 bg-card/70 p-6 backdrop-blur">
                  <div className="mb-4 text-primary">
                    {React.createElement(Icon, { className: "h-8 w-8" })}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
                </TiltedCard>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
