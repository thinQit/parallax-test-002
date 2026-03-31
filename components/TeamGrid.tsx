"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

interface TeamMember {
  name: string;
  title: string;
  imageUrl?: string;
  bio?: string;
}

interface TeamGridProps {
  headline: string;
  subheadline?: string;
  members: TeamMember[];
}

export default function TeamGrid({
  headline = "The People Behind the Work",
  subheadline = "A small, focused team crafting thoughtful digital experiences.",
  members = [
    {
      name: "Ava Morgan",
      title: "Creative Director",
      imageUrl:
        "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577363/site-images/team-people/12903169.jpg",
      bio: "Leads concept and visual systems with a minimalist, editorial approach.",
    },
    {
      name: "Noah Bennett",
      title: "Product Designer",
      imageUrl:
        "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577351/site-images/team-people/12903244.jpg",
      bio: "Designs intuitive interfaces that balance usability and brand expression.",
    },
    {
      name: "Mia Carter",
      title: "Frontend Engineer",
      imageUrl:
        "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577357/site-images/team-people/1181738.jpg",
      bio: "Builds performant, accessible experiences with polished interactions.",
    },
    {
      name: "Liam Hayes",
      title: "Strategist",
      imageUrl:
        "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577335/site-images/team-people/1181734.jpg",
      bio: "Connects business goals to clear digital roadmaps and outcomes.",
    },
  ],
}: Partial<TeamGridProps>) {
  return (
    <section className="py-28 md:py-36 bg-muted/50 border-y border-border/60">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {members.map(function (member, i) {
            return (
              <Card key={i} className="card-hover overflow-hidden rounded-xl border border-border/70 bg-card/70 text-center backdrop-blur">
                {member.imageUrl && (
                  <div className="aspect-square overflow-hidden">
                    <Image
                      src={member.imageUrl}
                      alt={member.name}
                      width={600}
                      height={600}
                      unoptimized
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                )}
                <CardContent className="p-5">
                  <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-primary">{member.title}</p>
                  {member.bio && <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
