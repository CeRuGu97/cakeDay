
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

const flavors = [
  { id: "flavor-vanilla", label: "Vanilla Bean" },
  { id: "flavor-strawberry", label: "Strawberry" },
  { id: "flavor-caramel", label: "Salted Caramel" },
];

export function FeaturedFlavors() {
  return (
    <section id="cakes" className="py-xl bg-white/40">
      <div className="container mx-auto px-lg">
        <div className="text-center mb-xl">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-foreground">Featured Flavors</h2>
          <div className="w-24 h-1.5 bg-primary mx-auto mt-md rounded-full opacity-20" />
        </div>

        <div className="grid md:grid-cols-3 gap-xl">
          {flavors.map((flavor) => {
            const imgData = PlaceHolderImages.find(img => img.id === flavor.id);
            return (
              <Card key={flavor.id} className="group overflow-hidden border-none bg-transparent shadow-none hover:translate-y-[-8px] transition-transform duration-300">
                <div className="relative overflow-hidden circular-top aspect-square mb-lg shadow-xl shadow-primary/5">
                  {imgData && (
                    <Image
                      src={imgData.imageUrl}
                      alt={flavor.label}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      data-ai-hint={imgData.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <CardContent className="text-center p-0">
                  <h3 className="text-2xl font-bold text-foreground mb-sm">{flavor.label}</h3>
                  <p className="text-muted-foreground text-sm uppercase tracking-widest font-semibold">Our Classic Favorite</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
