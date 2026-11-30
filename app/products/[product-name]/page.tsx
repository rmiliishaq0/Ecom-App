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
  params: Promise<{ "product-name": string}>;
};

const fallbackDetails = [
  "Flexible access built around real workflows.",
  "Simple setup through your iTolz account.",
  "Support for common access and subscription questions.",
];

import ProductBreadcrumb from "@/components/product-breadcrumb";
import ProductHero from "@/components/product-hero";
import ProductSideBar from "@/components/product-sidebar";
import ProductAbout from "@/components/product-about";
import { RelatedProduct } from "@/components/related-product";




export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { "product-name": productType } = await params;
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

export default async function ProductDetail({ params }: ProductPageProps) {
  const { "product-name": productType } = await params;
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
                      <ProductAbout product={product} />
                    </div>
                    <ProductSideBar isPack={false} product={product}/>
                </div>
                <RelatedProduct product={product}/>
            </CardContent> 
        </Card>
      </Stagger>
      <Footer />
    </main>
);
}
