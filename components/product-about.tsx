import { Product } from "@/utils/products";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { StaggerItem } from "./stagger-item";

export default function ProductAbout({product}:{product:Product}){
    return (
        <>
    <Card className="rounded-3xl border bg-background shadow-sm ring-1 ring-foreground/5 md:flex-1 space-y-4">
        <CardHeader className="px-6 md:px-8 pt-4 md:pt-6 ">

            <StaggerItem>
                    <CardTitle className="md:text-2xl font-semibold text-xl">
                        About {product.title.at(0)?.toUpperCase() + product.title.slice(1)}
                    </CardTitle>

                    <CardDescription>
                        Learn more about this subscription and who it is designed for.
                    </CardDescription>
            </StaggerItem>
         </CardHeader>

      <StaggerItem>
        <CardContent className="px-6 md:px-8 space-y-4 text-base leading-8 text-muted-foreground ">

            {product.about.map((text, index) => {
                const brandIndex = text.indexOf("iTolz");

                if (brandIndex === -1) {
                    return (
                    <p
                        key={index}
                        className="max-w-4xl text-base leading-7 text-muted-foreground"
                    >
                        {text}
                    </p>
                    );
                }

                return (
                    <p
                    key={index}
                    className="max-w-4xl text-base leading-7 text-muted-foreground"
                    >
                    {text.slice(0, brandIndex)}
                    <span className="font-medium text-foreground">iTolz</span>
                    {text.slice(brandIndex + "iTolz".length)}
                    </p>
                );
                })}

      </CardContent>
      </StaggerItem>
</Card>
        </>
    )
}