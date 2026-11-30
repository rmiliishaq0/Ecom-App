"use client"
import { StaggerItem } from "@/components/stagger-item";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Pack from "./pack";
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
import { ArrowRight, Blocks, Plus, PlusCircle, X } from "lucide-react";
import CustomButton from "./button";
import { OverflowList } from "react-responsive-overflow-list";
import { useRouter } from "next/navigation";

export default function PackBrowser() {
  const router = useRouter()
  const tools = [SiOpenai,SiNetflix,SiCanva,SiSpotify,SiFigma,SiInstagram,SiGithub]
  return (
    <CardContent className="space-y-4 md:space-y-6 p-4 md:p-6">
      <div className="flex flex-col md:gap-6 gap-4">
         <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array([4]).map((tool,index) => (
                <StaggerItem key={index}>
                    <Pack  isPopular link="" title="ds" description="dfdsf"  price={19} originalPrice={41} accent="bg-green-400" />
                </StaggerItem>
              ))} 
          </div>
          <Card className="bg-background flex md:flex-row flex-col md:justify-between md:items-center py-4 md:space-y-0 space-y-4">
              <CardHeader className=" flex items-stretch gap-4 justify-start flex-1">
                <StaggerItem>
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl flex justify-center items-center bg-primary/10">      
                    <Blocks className="size-[80%] text-primary"/>
                  </div>
                </StaggerItem>
                
                <div className="min-w-0 flex justify-between flex-col">
                    <StaggerItem>
                        <h2 className='text-xl font-bold'>
                        Build Your Own Pack
                      </h2>
                    </StaggerItem>
                
                    <StaggerItem>
                       <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                        Choose your tools. Build your perfect pack.
                      </p>
                    </StaggerItem>
                </div>
              </CardHeader>
              <CardContent className="py-0 flex gap-6 md:gap-8 md:justify-between flex-1 md:items-center md:flex-row flex-col ">                  
                  <div className="flex gap-4 flex-1">
      
                   <StaggerItem>
                     <OverflowList
                        items={tools}
                        renderItem={(Tool) => <div className="relative h-11 w-11 shrink-0 overflow-visible rounded-xl border-2 border-dashed border-primary bg-primary/10 flex items-center justify-center">
                              <div className="absolute -top-2 -right-2 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-card border">
                                <X className="size-3" />
                              </div>

                              <Tool className="size-[80%]" />
                            </div>
                          }
                        style={{gap:10}}
                        maxRows={1}
                        renderOverflow={()=><span></span>}
                        />  
                   </StaggerItem>
                    <StaggerItem>
                      <div className="ml-[-16] border-primary border-2 border-dashed relative h-11 w-11 shrink-0 overflow-hidden rounded-xl flex justify-center items-center bg-primary/10">      
                        <Plus className="size-[80%] "/>
                      </div>
                    </StaggerItem>
                  </div>

                  <StaggerItem>
                    <CustomButton
                        onClick={()=>router.push("/packs/build")}
                        variant={"primary"}
                        size="lg"
                        rightIcon={<ArrowRight className="size-4" />}
                    >
                    Build My Pack
                  </CustomButton>
                  </StaggerItem>
              </CardContent>
              
          </Card>
      </div>
    </CardContent>
  );
}
