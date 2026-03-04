
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-[5%] py-md md:py-lg flex items-center justify-between",
        isScrolled ? "glass-nav py-4 shadow-sm" : "bg-transparent"
      )}
    >
      <div className="flex items-center gap-2">
        <Link href="/" className="text-2xl font-headline font-bold text-primary tracking-tight">
          Dakingo
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-xl">
        {["Home", "Cakes", "Occasions", "Contact"].map((link) => (
          <Link
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            {link}
          </Link>
        ))}
      </div>

      <Button className="rounded-full px-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
        Order Now
      </Button>
    </nav>
  );
}
