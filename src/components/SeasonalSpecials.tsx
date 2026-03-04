
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

export function SeasonalSpecials() {
  const specialImage = PlaceHolderImages.find(img => img.id === "seasonal-special");

  return (
    <section className="py-xl">
      <div className="container mx-auto px-lg">
        <div className="bg-secondary/20 rounded-[48px] overflow-hidden grid md:grid-cols-2 items-center gap-0">
          <div className="relative h-[400px] md:h-full min-h-[500px]">
            {specialImage && (
              <Image
                src={specialImage.imageUrl}
                alt={specialImage.description}
                fill
                className="object-cover"
                data-ai-hint={specialImage.imageHint}
              />
            )}
          </div>
          <div className="p-xl md:p-[80px] space-y-lg">
            <Badge className="bg-primary hover:bg-primary text-white px-lg py-1 text-sm font-bold uppercase tracking-widest rounded-full mb-md">
              Seasonal Special
            </Badge>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-foreground">
              Spring Lemon Lavender
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Experience the refreshing blend of citrus and floral notes in our signature spring creation. Light, airy sponge layers infused with organic lavender and zesty lemon curd.
            </p>
            <div className="flex flex-col sm:flex-row gap-md pt-md">
              <Button size="lg" className="rounded-full h-14 px-xl font-bold">
                Discover More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
