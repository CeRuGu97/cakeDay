
"use client";

import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const reviews = [
  { 
    user: "Maria Gonzalez", 
    rating: 5, 
    comment: "The chocolate raspberry cake was absolutely divine. The perfect balance of rich dark chocolate and fresh fruit. Best cakes in town!",
    date: "2 days ago"
  },
  { 
    user: "James Wilson", 
    rating: 5, 
    comment: "Dakingo never disappoints. Ordered a custom cake for my daughter's wedding and it was both a visual masterpiece and delicious.",
    date: "1 week ago"
  },
  { 
    user: "Sarah Chen", 
    rating: 4.5, 
    comment: "Delicious and beautiful. The lemon lavender special is to die for. The staff is also incredibly helpful with custom orders.",
    date: "2 weeks ago"
  },
  { 
    user: "David Smith", 
    rating: 5, 
    comment: "Incredible attention to detail. You can really taste the quality of the ingredients. Highly recommend the salted caramel!",
    date: "1 month ago"
  }
];

export function Reviews() {
  return (
    <section id="reviews" className="py-xl bg-accent/10">
      <div className="container mx-auto px-lg">
        <div className="text-center mb-xl">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-foreground">Customer Love</h2>
          <p className="text-muted-foreground mt-md">What our community is saying about our bakes</p>
        </div>

        <div className="grid md:grid-cols-2 gap-lg">
          {reviews.map((review, i) => (
            <Card key={i} className="border-none shadow-sm rounded-lg overflow-hidden bg-white">
              <CardContent className="p-lg space-y-md">
                <div className="flex justify-between items-start">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, starI) => (
                      <Star 
                        key={starI} 
                        className={`w-5 h-5 ${starI < Math.floor(review.rating) ? 'fill-primary text-primary' : 'text-primary/20'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">{review.date}</span>
                </div>
                <p className="text-lg italic text-foreground/80 leading-relaxed">"{review.comment}"</p>
                <div className="flex items-center gap-md pt-md">
                  <Avatar className="h-12 w-12 border-2 border-accent">
                    <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                      {review.user.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-foreground">{review.user}</h4>
                    <p className="text-sm text-primary font-medium">Verified Customer</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
