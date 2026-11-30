"use client"
import { Product } from "@/utils/products";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import Link from "next/link";
import {Button} from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { StaggerItem } from "./stagger-item";
import Image from "next/image";
import { useIsMobile } from "@/hooks/useIsMobile";

export function RelatedProduct({ product }: { product: Product }) {
    const isMobile = useIsMobile()
    return (
        <Card className="rounded-3xl border bg-background shadow-sm ring-1 ring-foreground/5 md:flex-1 mt-4 md:mt-6 ">
          <CardHeader className="px-6 md:px-8 pt-4 md:pt-6 flex justify-between items-center flex-wrap">
                    <StaggerItem>
                      <CardTitle className="md:text-2xl font-semibold text-xl">Related Products</CardTitle>
                    </StaggerItem>
                    <StaggerItem>
                      <Button variant={"link"} >
                        <Link className="flex items-center gap-1" href={"/products"}>View all <ChevronRight/></Link>
                    </Button>
                    </StaggerItem>
                </CardHeader>
                <CardContent className="px-6 md:px-8 flex justify-center items-center">
                    <Carousel
                        opts={{
                            align:"center",
                        }}
                        className={isMobile ? "w-full" : "w-[calc(100%-100px)]" }
                        >
                        <CarouselContent >
                            {product?.relatedProduct?.map((i, index) => (
                            <CarouselItem key={index} className="basis-2/2 md:basis-1/2 lg:basis-1/3  xl:basis-1/4 py-2">
                                                <StaggerItem key={index}>
                  <Link
                    href={i.href}
                    className=" flex  gap-4 group  overflow-hiddenshadow-sm  hover:-translate-y-0.5 group h-full  rounded-3xl border bg-background p-4 ring-1 ring-foreground/5 transition hover:border-primary/40 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className={` relative flex h-14 w-14 tems-center justify-center overflow-hidden rounded-xl ${i.accent} text-white`}>
                          <Image
                            src={i.image}
                            alt={i.imageAlt}
                            fill
                            className="object-cover"
                          />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <div className="space-y-0.5">
                          <h2 className="font-semibold">{i.title}</h2>
                        <div className=" text-sm leading-6 text-muted-foreground">
                          {i.category}
                        </div>
                        </div>

                        <div className="text-lg font-bold text-primary  text-wrap">${i.price}<span className="text-sm font-medium ml-1 text-wrap">/mo</span></div>
                    </div>
                  </Link>
                </StaggerItem>
                            </CarouselItem>
                            ))}
                        </CarouselContent>
                        {!isMobile && (
                          <>
                            <CarouselPrevious />
                            <CarouselNext />
                          </>
                        )}
                        </Carousel>
                </CardContent>
        </Card>
    )
}