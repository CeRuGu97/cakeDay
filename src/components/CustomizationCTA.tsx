
"use client";

import { AIAssistant } from "./AIAssistant";

export function CustomizationCTA() {
  return (
    <section id="custom" className="py-xl container mx-auto px-lg">
      <div className="relative bg-primary rounded-[40px] p-xl md:p-[80px] text-center text-primary-foreground overflow-hidden shadow-2xl shadow-primary/30">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />
        
        <div className="relative z-10 space-y-lg max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-headline font-bold">Build Your Own Dream Cake</h2>
          <p className="text-xl opacity-90">
            Not sure what you want? Let our AI assistant help you design a masterpiece tailored to your specific taste and occasion.
          </p>
          <div className="pt-md flex justify-center">
            <AIAssistant />
          </div>
        </div>
      </div>
    </section>
  );
}
