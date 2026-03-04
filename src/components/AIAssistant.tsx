
"use client";

import { useState } from "react";
import { personalizeCake, type AICakePersonalizationOutput } from "@/ai/flows/ai-cake-personalization-assistant";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, Sparkles, Wand2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

const FLAVORS = ["Chocolate", "Vanilla", "Strawberry", "Red Velvet", "Lemon", "Caramel"];
const RESTRICTIONS = ["Gluten-Free", "Vegan", "Nut-Free", "Dairy-Free"];

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [occasion, setOccasion] = useState("");
  const [selectedFlavors, setSelectedFlavors] = useState<string[]>([]);
  const [selectedRestrictions, setSelectedRestrictions] = useState<string[]>([]);
  const [result, setResult] = useState<AICakePersonalizationOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await personalizeCake({
        occasion,
        preferredFlavors: selectedFlavors,
        dietaryRestrictions: selectedRestrictions,
      });
      setResult(response);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className="rounded-full border-primary text-primary hover:bg-primary/10 gap-2">
          <Wand2 className="w-4 h-4" />
          Personalize My Cake
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-lg border-b bg-muted/30">
          <DialogTitle className="text-2xl font-headline flex items-center gap-2">
            <Sparkles className="text-primary w-6 h-6" />
            Cake Design Assistant
          </DialogTitle>
          <DialogDescription>
            Tell us about your event and we'll design the perfect cake for you.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          {!result ? (
            <form onSubmit={handleSubmit} className="p-lg space-y-lg">
              <div className="space-y-sm">
                <Label htmlFor="occasion">What's the occasion?</Label>
                <Input
                  id="occasion"
                  placeholder="e.g. 5th Birthday, Golden Wedding Anniversary..."
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-sm">
                <Label>Preferred Flavors</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-md">
                  {FLAVORS.map((flavor) => (
                    <div key={flavor} className="flex items-center space-x-2">
                      <Checkbox
                        id={`flavor-${flavor}`}
                        checked={selectedFlavors.includes(flavor)}
                        onCheckedChange={(checked) => {
                          setSelectedFlavors(
                            checked
                              ? [...selectedFlavors, flavor]
                              : selectedFlavors.filter((f) => f !== flavor)
                          );
                        }}
                      />
                      <Label htmlFor={`flavor-${flavor}`} className="font-normal cursor-pointer">
                        {flavor}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-sm">
                <Label>Dietary Restrictions</Label>
                <div className="grid grid-cols-2 gap-md">
                  {RESTRICTIONS.map((res) => (
                    <div key={res} className="flex items-center space-x-2">
                      <Checkbox
                        id={`res-${res}`}
                        checked={selectedRestrictions.includes(res)}
                        onCheckedChange={(checked) => {
                          setSelectedRestrictions(
                            checked
                              ? [...selectedRestrictions, res]
                              : selectedRestrictions.filter((r) => r !== res)
                          );
                        }}
                      />
                      <Label htmlFor={`res-${res}`} className="font-normal cursor-pointer">
                        {res}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading || !occasion}
                className="w-full rounded-full h-12 text-lg font-bold"
              >
                {loading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
                {loading ? "Designing..." : "Generate Concepts"}
              </Button>
            </form>
          ) : (
            <ScrollArea className="h-full p-lg">
              <div className="space-y-xl pb-lg">
                <section>
                  <h3 className="text-xl font-bold mb-md text-primary flex items-center gap-2">
                    Design Concepts
                  </h3>
                  <div className="space-y-md">
                    {result.designConcepts.map((concept, i) => (
                      <div key={i} className="p-md rounded-lg bg-secondary/30 border border-secondary text-sm leading-relaxed">
                        {concept}
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-xl font-bold mb-md text-primary flex items-center gap-2">
                    Flavor Combinations
                  </h3>
                  <div className="flex flex-wrap gap-sm">
                    {result.flavorCombinations.map((flavor, i) => (
                      <Badge key={i} variant="secondary" className="px-md py-sm rounded-full bg-white border-primary/20 text-foreground">
                        {flavor}
                      </Badge>
                    ))}
                  </div>
                </section>

                <Button
                  onClick={() => setResult(null)}
                  variant="ghost"
                  className="w-full text-primary hover:text-primary hover:bg-primary/10"
                >
                  Start Over
                </Button>
              </div>
            </ScrollArea>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
