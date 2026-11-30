"use client";

import Image from "next/image";
import {  Ellipsis, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { StaggerItem } from "@/components/stagger-item";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import {  productCategories, products } from "@/utils/products";
import { OverflowList } from "react-responsive-overflow-list";
import { Checkbox } from "@/components/ui/checkbox"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { usePackStore } from "@/app/stores/pack-store";

const sortOptions = ["Featured", "Lowest price", "Highest savings"];

function priceValue(price: string) {
  return Number(price.replace(/[^0-9.]/g, ""));
}



export default function PackProducts() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Featured");

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products
      .filter((product) => category === "All" || product.category === category)
      .filter((product) => {
        if (!normalizedQuery) {
          return true;
        }

        return [product.title, product.category, product.description]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      })
      .sort((first, second) => {
        if (sort === "A to Z") {
          return first.title.localeCompare(second.title);
        }

  

        return 0;
      });
  }, [category, query, sort]);

  const hasFilters = category !== "All" || query.length > 0;

  const {selectedProducts,addProduct,removeProduct} = usePackStore()
  return (
    <CardContent className="space-y-4 md:space-y-6 p-0 m-0">
      <div className="flex flex-col md:gap-6 gap-4">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex gap-2 flex-nowrap">
            <button
                  type="button"
                  onClick={() => setCategory("All")}
                  data-active={category === "All"}
                  className="relative h-8 shrink-0 rounded-full border bg-background px-3 text-xs font-semibold text-muted-foreground transition hover:border-primary/40 hover:text-foreground data-[active=true]:border-primary data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
                >
                  All
                </button>
            <OverflowList
              items={productCategories}
              renderItem={(item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  data-active={category === item}
                  className="relative h-8 shrink-0 rounded-full border bg-background px-3 text-xs font-semibold text-muted-foreground transition hover:border-primary/40 hover:text-foreground data-[active=true]:border-primary data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
                >
                  {item}
                </button>
              )}
              style={{ gap: 10 }}
              maxRows={1}
              renderOverflow={() => (
                <div className="shrink-0 whitespace-nowrap">
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        className="flex h-8 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border bg-background px-3 text-xs font-semibold text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                      >
                        More <Ellipsis className="h-4 w-4" />
                      </button>
                    </PopoverTrigger>

                    <PopoverContent align="start">
                      <PopoverHeader>
                        <PopoverTitle>Title</PopoverTitle>
                        <PopoverDescription>
                          Description text here.
                        </PopoverDescription>
                      </PopoverHeader>
                    </PopoverContent>
                  </Popover>
                </div>
              )}
            />
          </div>

          <div className="grid gap-2 sm:grid-cols-[minmax(0,18rem)_9.5rem]  sm:justify-between shrink-0">
            <label className="flex  h-9 min-w-0 items-center gap-2 rounded-lg border bg-background px-3 text-sm text-muted-foreground focus-within:border-primary/50 focus-within:text-foreground">
              <Search className="size-4 shrink-0" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
                placeholder="Search products"
                type="search"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="rounded-full p-0.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </label>

            <label className="flex h-9 items-center gap-2 rounded-lg border bg-background px-3 text-sm text-muted-foreground">
              <SlidersHorizontal className="size-4 shrink-0" />
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-foreground outline-none"
                aria-label="Sort products"
              >
                {sortOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

         <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleProducts.map((tool) => (
                <StaggerItem key={tool.title}>
                  <div
                    onClick={() => selectedProducts.some((v)=>v==tool.id) ? removeProduct(tool.id) : addProduct(tool.id)}
                    className={selectedProducts.some((v)=>v==tool.id) ?"group  overflow-hidden   hover:-translate-y-0.5 group flex h-full flex-col rounded-3xl border bg-background p-4 ring-1 ring-foreground/5 transition border-primary/40 shadow-md" :"group  overflow-hiddenshadow-sm  hover:-translate-y-0.5 group flex h-full flex-col rounded-3xl border bg-background p-4 ring-1 ring-foreground/5 transition hover:border-primary/40 hover:shadow-md"}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className={` relative flex h-14 w-14 tems-center justify-center overflow-hidden rounded-xl ${tool.accent} text-white`}>
                          <Image
                            src={tool.image}
                            alt={tool.imageAlt}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <Checkbox  checked={selectedProducts.some((v)=>v==tool.id)? true : false} onCheckedChange={
                          (v)=>{
                          if(v){
                            addProduct(tool.id)
                          }else{
                              removeProduct(tool.id)
                          }
                        }} />
                    </div>

                    <h2 className="mt-4 font-semibold">{tool.title}</h2>
                    <div className="mt-2  text-sm leading-6 text-muted-foreground">
                      {tool.category}
                    </div>

                    <div className="mt-2 md:mt-4">
                      <div className="text-xl font-bold text-primary">${tool.price}<span className="text-sm font-medium ml-1">/mo</span></div>
                    </div>
                  </div>
                </StaggerItem>
              ))} 
          </div>

        {visibleProducts.length === 0 && (
          <div className="rounded-lg border bg-background p-8 text-center">
            <div className="text-base font-semibold">No products found</div>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              Try another search term or reset the current filters.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-4"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </CardContent>
  );
}
