"use client"
import { Product } from "@/utils/products";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { StaggerItem } from "./stagger-item";
import { OverflowList } from "react-responsive-overflow-list";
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
import { useState } from "react";
import { Button } from "./ui/button";
import { AnimatePresence,motion } from "motion/react";

export default function ProductIncluded({product}:{product:Product}){
    const [expanded, setExpanded] = useState(false);
    const tools = [SiOpenai,SiNetflix,SiCanva,SiSpotify,SiFigma,SiInstagram,SiGithub,SiYoutube,SiOpenai,SiNetflix,SiCanva,SiSpotify,SiFigma,SiInstagram,SiGithub,SiYoutube,SiNetflix,SiCanva,SiSpotify,SiFigma,SiInstagram,SiGithub,SiYoutube,SiOpenai,SiNetflix,SiCanva,SiSpotify,SiFigma,SiInstagram,SiGithub,SiYoutube]
    return (
        <>               
    <Card className="rounded-3xl border bg-background shadow-sm ring-1 ring-foreground/5 md:flex-1 space-y-4">
        <CardHeader className="px-6 md:px-8 pt-4 md:pt-6">
            <StaggerItem>
                    <div className="flex justify-between ">
                        <CardTitle className="md:text-2xl font-semibold text-xl">
                            What's Included
                        </CardTitle>
                        <Button onClick={()=>{setExpanded((prev)=>!prev)}} variant={"ghost"}>
                            {expanded ? "Show less" : "Show All"}
                        </Button>
                    </div>
            </StaggerItem>
         </CardHeader>

      <StaggerItem>
        <CardContent className="px-6 md:px-8 space-y-4 lg:mb-6 mb-4 text-base leading-8 text-muted-foreground flex items-center">
            <StaggerItem>
                <AnimatePresence mode="wait" initial={false}>
  {!expanded ? (
    <motion.div
        layout
      key="collapsed"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <OverflowList
        items={tools}
        renderItem={(Tool, index) => (
          <div
            key={index}
            className="size-25 rounded-3xl bg-card border border-card flex flex-col gap-1 items-center justify-center"
          >
            <div className="relative size-11 overflow-hidden shrink-0 rounded-xl flex items-center justify-center bg-black">
              <Tool className="size-8" />
            </div>

            <div>dfd</div>
          </div>
        )}
        maxRows={2}
        style={{ gap: 10 }}
        renderOverflow={(hidden) => (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="size-25 rounded-3xl border border-card flex items-center justify-center bg-black font-medium text-white text-md cursor-pointer"
          >
            +{hidden.length}
          </button>
        )}
      />
    </motion.div>
  ) : (
    <motion.div
      key="expanded"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="flex flex-wrap gap-[10px]"
    >
      {tools.map((Tool, index) => (
        <motion.div
          key={index}
          layout
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{
            duration: 0.2,
            delay: index * 0.015,
          }}
          className="size-25 rounded-3xl bg-card border border-card flex flex-col gap-1 items-center justify-center"
        >
          <div className="relative size-11 overflow-hidden shrink-0 rounded-xl flex items-center justify-center bg-black">
            <Tool className="size-8" />
          </div>

          <div>dfd</div>
        </motion.div>
      ))}
    </motion.div>
  )}
</AnimatePresence>
            </StaggerItem>
      </CardContent>
      </StaggerItem>              

</Card>
        </>
    )
}