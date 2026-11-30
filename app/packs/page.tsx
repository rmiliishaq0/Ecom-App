import { Star } from "lucide-react";
import Footer from "@/components/footer";
import { Stagger } from "@/components/stagger";
import { StaggerItem } from "@/components/stagger-item";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import PackBrowser from "@/components/pack-browser";

export default function Packs(){
    return (
        <main className="flex flex-col gap-4 py-6 md:gap-6 md:py-8 lg:gap-8">
              <Stagger>
                <Card className="overflow-hidden">
                  <CardHeader className="pt-4 text-center md:pt-6">
                    <div className="flex flex-col items-center justify-center gap-4">
                      <StaggerItem>
                        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/70 px-4 py-1.5 text-sm text-primary shadow-sm">
                          <Star className="size-4" />
                          Curated Packs
                        </div>
                      </StaggerItem>
                      <div className="max-w-3xl">
                        <StaggerItem>
                          <CardTitle className="text-2xl font-bold tracking-tight md:text-4xl leading-tight ">
                            More Tools. Less Cost.
                          </CardTitle>
                        </StaggerItem>
                        <StaggerItem>
                          <CardDescription className="mx-auto mt-2 max-w-2xl leading-6 text-muted-foreground md:text-base">
                              Get the tools you actually use in one affordable subscription. Save more compared to buying individual plans.
                          </CardDescription>
                        </StaggerItem>
                      </div>
                    </div>
                  </CardHeader>
                  <PackBrowser />
                </Card>
              </Stagger>
        
              <Footer />
            </main>
    )
}