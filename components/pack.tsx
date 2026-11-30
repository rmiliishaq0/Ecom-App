"use client"
import Link from "next/link";
import {
  SiOpenai,
  SiNetflix,
  SiCanva,
  SiSpotify,
  SiFigma,
  SiInstagram,
  SiGithub,
  SiYoutube,
} from "react-icons/si";

type PackProps={
    link:string
    accent:string
    image?:string
    alt?:string
    title:string
    description:string
    price:number,
    originalPrice:number
    isPopular:boolean
}

import Image from "next/image";
import CustomButton from "./button";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader } from "./ui/card";
import { cn } from "@/lib/utils";

import { OverflowList } from "react-responsive-overflow-list";
import { StaggerItem } from "./stagger-item";
import { productFeatures } from "@/utils/constants";
import { motion } from "motion/react";

export default function  Pack({link,accent,image,alt,title,description,price,originalPrice, isPopular=false}:PackProps){
    const tools = [SiOpenai,SiNetflix,SiCanva,SiSpotify,SiFigma,SiInstagram,SiGithub,SiYoutube,SiOpenai,SiNetflix,SiCanva,SiSpotify,SiFigma,SiInstagram,SiGithub,SiYoutube]
    return(
    <Link href={link}>
      <Card
        className={cn(
          "bg-background group relative flex h-full w-full flex-col text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg gap-2",
          isPopular
            ? "overflow-visible  border-primary/60 ring-2 ring-primary/40"
            : "hover:border-primary/30"
        )}
      >
        {isPopular && (
            <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
            <span className="inline-flex items-center whitespace-nowrap rounded-full bg-primary px-4 py-1  text-sm font-medium text-primary-foreground shadow-sm">
              <Sparkles className="mr-1 h-3.5 w-3.5" />
              Most Popular
            </span>
          </div>
        )}

    <CardHeader className={cn(' flex items-stretch gap-4 justify-start', isPopular && 'pt-4')}>
            <StaggerItem>
              <div
                className={cn(
                "relative h-14 w-14 shrink-0 overflow-hidden rounded-xl flex justify-center items-center",
                accent
                )}
            >
                {image ? <Image
                src={image}
                alt={alt || ""}
                fill
                className="object-cover"
                /> : 
                <SiOpenai className="size-[80%] "/>
                }
            </div>
            </StaggerItem>

            <div className="min-w-0 flex justify-between flex-col">
                <StaggerItem>
                    <h2 className={cn(
                      'text-xl font-bold',
                          isPopular && 'text-primary',
                      )}>
                  {title}
                  </h2>
                </StaggerItem>
                <StaggerItem>
                  <p className="line-clamp-2 min-h-12 text-sm leading-6 text-muted-foreground">
                    {description}
                  </p>
                </StaggerItem>
            </div>
        </CardHeader>      

        <CardContent className="space-y-4 md:space-y-6">
            <StaggerItem>
              <OverflowList
                items={tools}
                renderItem={(Tool) => <div className="relative size-11 shrink-0 overflow-hidden rounded-xl flex justify-center items-center bg-black"><Tool className="size-8"/></div>}
                style={{gap:8}}
                maxRows={1}
                renderOverflow={(hidden) => (
                    <Badge variant={"outline"} className="size-11 bg-black rounded-xl font-medium text-white text-md">
                        +{hidden.length}
                    </Badge>
                )}
                />   
            </StaggerItem>     
                <div className="space-y-4">
                    {productFeatures.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 + featureIndex * 0.05 }}
                      className="flex items-center gap-2 text-sm"
                    >
                      <div
                        className={cn(
                          'flex h-5 w-5 items-center justify-center rounded-full',
                          isPopular
                            ? 'bg-primary/10 text-primary'
                            : 'bg-secondary text-secondary-foreground',
                        )}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </div>
                      <span
                        className={
                          isPopular
                            ? 'text-foreground'
                            : 'text-muted-foreground'
                        }
                      >
                        {feature.title}
                      </span>
                    </motion.div>
                  ))}
                </div>

            <div className="flex items-center justify-between gap-2 px-1">
                <div className="flex items-baseline gap-4">
                    <StaggerItem>
                      <div className={cn(
                                    'text-2xl font-bold',
                                    isPopular ? 'text-primary' : 'text-foreground',
                                )}>
                    ${price}
                    <span className="ml-1 text-sm font-medium">/mo</span>
                    </div>
                    </StaggerItem>

                    <StaggerItem>
                      <p className="text-sm text-muted-foreground line-through">
                      ${originalPrice}
                      <span className="ml-1 font-medium">/mo</span>
                      </p>
                    </StaggerItem>
                </div>

                <StaggerItem>
                  <Badge className="shrink-0 border border-primary/20 bg-primary/10 px-2 text-xs text-primary">
                    Save{" "}
                    {Math.round(
                    ((originalPrice - price) / originalPrice) * 100
                    )}
                    %
                </Badge>
                </StaggerItem>
             </div>
            <StaggerItem>
              <CustomButton
                variant={!!isPopular ? "primary":"outline"}
                    fullWidth
                    size="lg"
                    rightIcon={<ArrowRight className="size-4" />}
                >
                Get This Pack
            </CustomButton>
            </StaggerItem>
        </CardContent>
  </Card>
</Link>
    )
}