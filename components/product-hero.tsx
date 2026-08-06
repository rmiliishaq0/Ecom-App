import Image from "next/image";
import { Card, CardContent } from "./ui/card";
import { StaggerItem } from "./stagger-item";
import { Product } from "@/utils/products";
import { Badge } from "./ui/badge";


export default function ProductHero({product}:{product:Product}){
    return(
        <Card className="overflow-hidden rounded-3xl border bg-background shadow-sm ring-1 ring-foreground/5">
                  <CardContent className="p-4 md:p-6 ">
                    <div className="flex flex-col md:gap-6 gap-4 md:flex-row">
                      <StaggerItem>
                      <div className="relative size-24 md:size-28 lg:size-32 shrink-0 overflow-hidden rounded-2xl border border-primary/10 bg-gradient-to-br from-card to-card/60 p-3 shadow-sm">
                        <Image
                          src={product.image}
                          alt={product.imageAlt}
                          fill
                          className="object-cover"
                          priority
                        />
                      </div>
                    </StaggerItem>
                   <div className="flex-1 space-y-4">
                    <StaggerItem>
                      <h1 className="max-w-4xl font-bold tracking-tight md:text-5xl">
                        {product.title}
                      </h1>
                    </StaggerItem>

                    <StaggerItem>
                      <p className="max-w-4xl text-base leading-7 text-muted-foreground">
                        {product.description}
                      </p>
                    </StaggerItem>
                    <StaggerItem>
                     {product.tags && (
                        <div className="flex flex-wrap gap-2">
                          {product.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="px-2.5 p-3.5">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </StaggerItem>
                      </div>
                    </div>

                  </CardContent>
                </Card >
    )
}