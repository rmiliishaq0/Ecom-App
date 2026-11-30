import Footer from "@/components/footer";
import PackBreadcrumb from "@/components/pack-breadcrumb";
import PackProducts from "@/components/pack-products";
import { Stagger } from "@/components/stagger";
import { Card, CardContent, CardHeader,  } from "@/components/ui/card";
import YourPack from "@/components/your-pack";

export default function BuildPack() {
  return (
    <main className="flex flex-col gap-4 py-6 md:gap-6 md:py-8 lg:gap-8">
      <Stagger>
        <Card className="overflow-hidden ">
          <CardHeader className="pt-4 md:pt-6 px-4 md:px-6">
            <PackBreadcrumb /> 
          </CardHeader>
            <CardContent className="p-4 md:p-6 pt-2 md:pt-4 ">
                <div className="grid gap-4 md:gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
                    <PackProducts/>
                    <YourPack />
                </div>
            </CardContent>         
            </Card>
      </Stagger>

      <Footer />
    </main>

    
  );
}