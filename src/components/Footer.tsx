
"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="py-xl bg-foreground text-background">
      <div className="container mx-auto px-lg">
        <div className="grid md:grid-cols-3 gap-xl items-start">
          <div className="space-y-md">
            <h3 className="text-3xl font-headline font-bold tracking-tight">Dakingo</h3>
            <p className="opacity-70 max-w-xs">
              Crafting moments of pure joy through artisanal baking and premium ingredients.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-lg">
            <div className="space-y-md">
              <h4 className="font-bold uppercase tracking-widest text-sm opacity-50">Shop</h4>
              <ul className="space-y-sm text-sm">
                <li><Link href="#cakes" className="hover:text-primary transition-colors">Cakes</Link></li>
                <li><Link href="#flavors" className="hover:text-primary transition-colors">Flavors</Link></li>
                <li><Link href="#custom" className="hover:text-primary transition-colors">Custom Orders</Link></li>
              </ul>
            </div>
            <div className="space-y-md">
              <h4 className="font-bold uppercase tracking-widest text-sm opacity-50">Support</h4>
              <ul className="space-y-sm text-sm">
                <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">FAQ</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Shipping</Link></li>
              </ul>
            </div>
          </div>
          <div className="space-y-md">
            <h4 className="font-bold uppercase tracking-widest text-sm opacity-50">Stay Sweet</h4>
            <p className="text-sm opacity-70">Join our newsletter for seasonal specials and sweet surprises.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/10 border-white/20 rounded-full px-lg py-2 text-sm flex-1 outline-none focus:ring-1 ring-primary"
              />
              <button className="bg-primary hover:bg-primary/90 text-white rounded-full px-lg py-2 text-sm font-bold">Join</button>
            </div>
          </div>
        </div>
        <div className="mt-xl pt-lg border-t border-white/10 text-center text-xs opacity-40">
          © {new Date().getFullYear()} Dakingo Bakery. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
