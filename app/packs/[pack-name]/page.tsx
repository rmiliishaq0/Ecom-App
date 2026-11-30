import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/footer";
import { Stagger } from "@/components/stagger";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { formatSegment, getProduct } from "@/utils/products";


type ProductPageProps = {
  params: Promise<{ "pack-name": string}>;
};

const fallbackDetails = [
  "Flexible access built around real workflows.",
  "Simple setup through your iTolz account.",
  "Support for common access and subscription questions.",
];

import ProductBreadcrumb from "@/components/product-breadcrumb";
import ProductHero from "@/components/product-hero";
import ProductSideBar from "@/components/product-sidebar";
import ProductIncluded from "@/components/product-included";




export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { "pack-name": productType } = await params;
  const product = getProduct(productType);

  if (!product) {
    return {
      title: `${formatSegment(productType)} | iTolz`,
    };
  }

  return {
    title: `${product.title} | iTolz`,
    description: product.description,
  };
}

export default async function PackDetail({ params }: ProductPageProps) {
  const { "pack-name": productType } = await params;
  const product = getProduct(productType);

  if (!product) {
    notFound();
  }

  const productDetails = fallbackDetails;

  return (
    <main className="flex flex-col gap-4  md:gap-6  lg:gap-8"> 
      <Stagger >
        <Card className="overflow-hidden md:mt-6 lg:mt-8 mt-4">
          <CardHeader className="pt-4 md:pt-6 px-4 md:px-6">
             <ProductBreadcrumb title={product.title} /> 
          </CardHeader>

            <CardContent className="p-4 md:p-6 pt-2 md:pt-4 ">
                <div className="grid gap-4 md:gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
                    <div className="flex flex-col gap-4 md:gap-6">
                      <ProductHero product={product}/>
                      <ProductIncluded product={product} />
                    </div>
                    <ProductSideBar isPack product={product}/>
                </div>
            </CardContent> 
        </Card>
      </Stagger>
      <Footer />
    </main>
);
}
