"use client"
import { StaggerItem } from "./stagger-item";
import { Card, CardContent, CardHeader } from "./ui/card";
import {Badge} from "@/components/ui/badge"
import { Field,  FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator";
import CustomButton from "@/components/button";
import { products } from "@/utils/products";
import { usePackStore } from "@/app/stores/pack-store";
import Image from "next/image";
import { CircleX } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "./ui/scroll-area";
import { calculatePackPrice } from "@/utils/calculate-pack-price";

export default function YourPack(){
    const product = {price:33,originalPrice:14}
    const {selectedProducts,removeProduct} = usePackStore()
    const {subtotal, toolDiscount, durationDiscount, totalDiscount, discountAmount, total} = calculatePackPrice(
      selectedProducts.reduce((sum, p) => sum + p.price, 0),
      selectedProducts.length,
      12 // Assuming a 12-month duration for the pack
    );
    return(
          <Card className="rounded-3xl border shadow-sm overflow-hidden  bg-background ring-1 ring-foreground/5 ">
          <CardContent className="md:p-6 p-4">
            <div className="md:space-y-6 space-y-4 ">
              <Card className="pb-0">
                <CardHeader className="flex flex-wrap items-center justify-between">
                  Your Pack <Badge variant={"outline"}>{selectedProducts.length} tools</Badge>
                </CardHeader>
                <CardContent className=" p-0 m-0">
                  <Card className="bg-background min-h-0">                        
                    <ScrollArea className="h-40">
                      <CardContent className="flex gap-4 flex-col">
                        {selectedProducts.length >0 ? products.filter((v)=> new Set(selectedProducts).has(v.id)).map((i)=>
                         <React.Fragment key={i.id}>
                           <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center justify-center gap-2">
                            <div className={` relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl ${i.accent} text-white`}>
                            <Image
                              src={i.image}
                              alt={i.imageAlt}
                              fill
                              className="object-cover"
                            />                        
                          </div>
                          <h2 className=" font-semibold">{i.title}</h2>
                        </div>
                        <div className="flex gap-2 items-center">
                            <div className="text-lg font-bold text-primary">${i.price}</div>
                            <button
                                type="button"
                                onClick={() =>
                                  removeProduct(i.id)
                                }
                                className="group flex size-7 items-center justify-center rounded-full transition-colors hover:bg-muted"
                                aria-label={`Remove ${i.title}`}
                              >
                                <CircleX className="size-4 text-muted-foreground transition-colors group-hover:text-destructive" />
                              </button>
                        </div>
                      </div> 
                      <Separator/>       
                         
                         </React.Fragment>               
                        )
                        : <div className="flex items-center justify-center text-muted-foreground h-40">No products selected</div>}
                    </CardContent>                        
                    </ScrollArea>             
                  </Card>
                </CardContent>
              </Card>
              <StaggerItem>
                  <div className="space-y-1 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    iTolz Price
                  </p>

                  <p className="text-4xl font-bold text-primary">
                    ${product.price}<span className="text-sm font-medium ml-1">/mo</span>
                  </p>

                  <p className="text-sm text-muted-foreground">
                    Regular price{" "}
                    <span className="line-through">${product.originalPrice}</span>
                  </p>

                  </div>
                <Badge  className="border border-primary/20 bg-primary/10 text-primary text-xs px-2">
                    Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </Badge>
                </div>
              </StaggerItem>
              <StaggerItem>
                <Field  className="w-full ">
                  <FieldLabel>Duration</FieldLabel>
                  <Select>
                    <SelectTrigger >
                      <SelectValue />
                    </SelectTrigger>
                        <SelectContent position="item-aligned">                      
                          <SelectGroup>
                          <SelectItem value="1 Month">
                              1 Month
                          </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
                </StaggerItem>               
                <StaggerItem>
                  <CustomButton disabled={selectedProducts.length<2} fullWidth variant="primary" size="lg" className={cn(selectedProducts.length<2 ? "cursor-not-allowed" : "cursor-pointer")}>
                     Build My Pack
                  </CustomButton>
                </StaggerItem>
            </div>

          </CardContent>           
        </Card>
         )
}

function calculaePackPrice(): { subtotal: any; toolDiscount: any; durationDiscount: any; totalDiscount: any; discountAmount: any; total: any; } {
  throw new Error("Function not implemented.");
}
