
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-cake");

  return (
    <section id="home" className="relative pt-[120px] pb-xl md:py-xl min-h-[90vh] flex items-center">
      <div className="container mx-auto px-lg grid md:grid-cols-2 gap-xl items-center">
        <div className="space-y-lg order-2 md:order-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground leading-tight">
            Indulge in Dakingo's <span className="text-primary italic">Decadent</span> Chocolate Delight
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto md:mx-0">
            Customized cakes crafted with the finest ingredients for your most celebratory moments.
          </p>
          <div className="flex flex-col sm:flex-row gap-md justify-center md:justify-start pt-md">
            <Button size="lg" className="rounded-full h-14 px-xl text-lg font-bold shadow-lg shadow-primary/20">
              Order Here
            </Button>
            <Button size="lg" variant="outline" className="rounded-full h-14 px-xl text-lg font-bold border-primary text-primary hover:bg-primary/5">
              View Menu
            </Button>
          </div>
        </div>

        <div className="relative order-1 md:order-2">
          <div className="absolute -inset-4 bg-accent/30 rounded-full blur-3xl -z-10 animate-pulse" />
          <div className="relative overflow-hidden rounded-[40px] shadow-2xl shadow-primary/10 transform rotate-2 hover:rotate-0 transition-transform duration-500">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={600}
                height={600}
                className="w-full h-auto object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
            )}
          </div>
          {/* Decorative floating shapes */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary rounded-full opacity-10 animate-bounce" style={{ animationDuration: '4s' }} />
          <div className="absolute -bottom-5 -left-10 w-16 h-16 bg-accent rounded-lg opacity-20 rotate-12 animate-bounce" style={{ animationDuration: '3s' }} />
        </div>
      </div>
    </section>
  );
}
