import { Product } from "@/utils/products";
import { StaggerItem } from "./stagger-item";
import { Card, CardContent } from "./ui/card";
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
import { productFeatures } from "@/utils/constants";

export default function ProductSideBar({product,isPack}:{product:Product,isPack:boolean}){
    return(
         <Card className="rounded-3xl border shadow-sm overflow-hidden  bg-background ring-1 ring-foreground/5 ">
          <CardContent className="md:p-6 p-4">

            <div className="md:space-y-6 space-y-4">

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
                  <Separator />
                </StaggerItem>
                <div className="space-y-4">
                  {productFeatures.map((detail) => (
                  <StaggerItem key={detail.title}>
                    <div className="flex gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10">
                          {<detail.icon className="size-5 text-primary" />}
                        </div>

                        <div>
                          <h3 className="font-semibold">{detail.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {detail.description}
                          </p>
                        </div>
                      </div>
                </StaggerItem>

                  ))}
                  </div>
                <StaggerItem>
                  <div className="flex flex-col gap-4">
                    {isPack ? 
                        <CustomButton fullWidth variant="primary" size="lg" className="cursor-pointer" >
                           Get This Pack                 
                        </CustomButton>
                    : (product.isFree ? (
                      <>
                        <CustomButton fullWidth variant="primary" size="lg" className="cursor-pointer">
                            Use for Free
                        </CustomButton>
                        <CustomButton fullWidth variant="outline" size="lg" className="cursor-pointer">
                          Unlock All Features                  
                        </CustomButton>
                      </>
                    ): 
                    <>
                      <CustomButton fullWidth variant="outline" size="lg" className="cursor-pointer">
                        Get This Tool                
                      </CustomButton>
                    </>
                      // if user have it "Open Tool" need to implement
                    
                    )}
                  </div>
                </StaggerItem>
            </div>

          </CardContent>
        </Card>
    )
}