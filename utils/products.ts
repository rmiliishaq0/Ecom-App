export type Product = {
  id:string,
  title: string;
  slug: string;
  type: string;
  category: string;
  description: string;
  price: number;
  originalPrice: number;
  href: string;
  image: string;
  imageAlt: string;
  //badge: string;
  accent: string;
  isFree?: boolean;
  tags?: string[];
  about:string[];
  relatedProduct?:Product[]
};

export const products: Product[] = [
  {
    id:"1",
    title: "ChatGPT Plus",
    slug: "chatgpt-plus",
    type: "ai-tools",
    category: "AI Tools",
    description:
      "Access advanced AI workflows, faster responses, file analysis, and daily productivity support.",
    price: 13.99,
    href: "/products/chatgpt-plus",
    image: "/products/chatGpt.webp",
    imageAlt: "ChatGPT Plus AI assistant product preview",
    accent: "bg-emerald-500",
    isFree:true,
    originalPrice: 20.00,
    tags: ["AI", "Productivity"],
    about:[
      `ChatGPT Plus gives you access to OpenAI's premium AI experience,helping you write content, generate code, summarize documents,brainstorm ideas, analyze files, and complete everyday work faster.`
      ,`Purchasing through iTolz
          provides a more affordable way to enjoy premium tools while keeping
          access simple and convenient. Whether you're a student, freelancer,
          creator, or business owner, ChatGPT Plus can improve productivity
          across many daily tasks.`
    ],
    relatedProduct:[{
          id:"2",
       title: "ChatGPT Plus",
    slug: "chatgpt-plus",
    type: "ai-tools",
    category: "AI Tools",
    description:
      "Access advanced AI workflows, faster responses, file analysis, and daily productivity support.",
    price: 13.99,
    href: "/products/chatgpt-plus",
    image: "/products/chatGpt.webp",
    imageAlt: "ChatGPT Plus AI assistant product preview",
    accent: "bg-emerald-500",
    isFree:true,
    originalPrice: 20.00,
    tags: ["AI", "Productivity"],
    about:[
      `ChatGPT Plus gives you access to OpenAI's premium AI experience,helping you write content, generate code, summarize documents,brainstorm ideas, analyze files, and complete everyday work faster.`
      ,`Purchasing through iTolz
          provides a more affordable way to enjoy premium tools while keeping
          access simple and convenient. Whether you're a student, freelancer,
          creator, or business owner, ChatGPT Plus can improve productivity
          across many daily tasks.`
    ],
    },
    {
          id:"3",
    title: "Midjourney Pro",
    slug: "midjourney-pro",
    type: "ai-tools",
    category: "AI Tools",
    description:
      "Generate polished concepts, visuals, and campaign-ready creative assets with premium image tools.",
    price: 1,
    href: "/ai-tools/midjourney-pro",
    image: "/products/midjourney-pro.png",
    imageAlt: "Midjourney Pro image generation product preview",
    accent: "bg-zinc-600",
    originalPrice: 20.00,
    tags: ["AI", "Productivity"],
    about:[
      `ChatGPT Plus gives you access to OpenAI's premium AI experience,helping you write content, generate code, summarize documents,brainstorm ideas, analyze files, and complete everyday work faster.`
      ,`Purchasing through iTolz
          provides a more affordable way to enjoy premium tools while keeping
          access simple and convenient. Whether you're a student, freelancer,
          creator, or business owner, ChatGPT Plus can improve productivity
          across many daily tasks.`
    ]
  },
  {
          id:"4",
  title: "Canva Pro",
    slug: "canva-pro",
    type: "design",
    category: "Design",
    description:
      "Use premium templates, brand kits, magic tools, background removal, and flexible export options.",
    price: 3,
    href: "/design/canva-pro",
    image: "/products/canva-pro.png",
    imageAlt: "Canva Pro design product preview",
    accent: "bg-cyan-500",
    originalPrice: 20.00,
    tags: ["AI", "Productivity"],
    about:[]
  },
  {
        id:"5",
    title: "Netflix Premium",
    slug: "netflix-premium",
    type: "streaming",
    category: "Streaming",
    description:
      "Premium entertainment access for movies and shows with simple monthly access through iTolz.",
    price: 5,
    href: "/streaming/netflix-premium",
    image: "/products/netflix-premium.png",
    imageAlt: "Netflix Premium streaming product preview",
    accent: "bg-red-500",
    originalPrice: 20.00,
    tags: ["AI", "Productivity"],
    about:[]
  },
  {
        id:"6",
    title: "Adobe CC Full",
    slug: "adobe-cc-full",
    type: "design",
    category: "Design",
    description:
      "Creative apps for photo editing, video, illustration, layout, and professional production work.",
    price: 10,
    href: "/design/adobe-cc-full",
    image: "/products/adobe-cc-full.png",
    imageAlt: "Adobe CC Full creative suite product preview",
    accent: "bg-rose-500",
    originalPrice: 20,
    tags: ["AI", "Productivity"],
    about:[]
  },
  {

        id:"7",
    title: "GitHub Copilot",
    slug: "github-copilot",
    type: "development",
    category: "Development",
    description:
      "AI coding assistance for faster development, refactoring, documentation, and daily engineering work.",
    price: 20,
    href: "/development/github-copilot",
    image: "/products/github-copilot.png",
    imageAlt: "GitHub Copilot AI coding product preview",
    accent: "bg-violet-500",
    originalPrice: 20,
    tags: ["AI", "Productivity"],
    about:[]
  }
  ]
  },
  {
        id:"8",
    title: "Midjourney Pro",
    slug: "midjourney-pro",
    type: "ai-tools",
    category: "AI Tools",
    description:
      "Generate polished concepts, visuals, and campaign-ready creative assets with premium image tools.",
    price: 1,
    href: "/ai-tools/midjourney-pro",
    image: "/products/midjourney-pro.png",
    imageAlt: "Midjourney Pro image generation product preview",
    accent: "bg-zinc-600",
    originalPrice: 20.00,
    tags: ["AI", "Productivity"],
    about:[
      `ChatGPT Plus gives you access to OpenAI's premium AI experience,helping you write content, generate code, summarize documents,brainstorm ideas, analyze files, and complete everyday work faster.`
      ,`Purchasing through iTolz
          provides a more affordable way to enjoy premium tools while keeping
          access simple and convenient. Whether you're a student, freelancer,
          creator, or business owner, ChatGPT Plus can improve productivity
          across many daily tasks.`
    ]
  },
  {
        id:"9",
    title: "Canva Pro",
    slug: "canva-pro",
    type: "design",
    category: "Design",
    description:
      "Use premium templates, brand kits, magic tools, background removal, and flexible export options.",
    price: 3,
    href: "/design/canva-pro",
    image: "/products/canva-pro.png",
    imageAlt: "Canva Pro design product preview",
    accent: "bg-cyan-500",
    originalPrice: 20.00,
    tags: ["AI", "Productivity"],
    about:[]
  },
  {
        id:"10",
    title: "Netflix Premium",
    slug: "netflix-premium",
    type: "streaming",
    category: "Streaming",
    description:
      "Premium entertainment access for movies and shows with simple monthly access through iTolz.",
    price: 5,
    href: "/streaming/netflix-premium",
    image: "/products/netflix-premium.png",
    imageAlt: "Netflix Premium streaming product preview",
    accent: "bg-red-500",
    originalPrice: 20.00,
    tags: ["AI", "Productivity"],
    about:[]
  },
  {
        id:"11",
    title: "Adobe CC Full",
    slug: "adobe-cc-full",
    type: "design",
    category: "Design",
    description:
      "Creative apps for photo editing, video, illustration, layout, and professional production work.",
    price: 10,
    href: "/design/adobe-cc-full",
    image: "/products/adobe-cc-full.png",
    imageAlt: "Adobe CC Full creative suite product preview",
    accent: "bg-rose-500",
    originalPrice: 20,
    tags: ["AI", "Productivity"],
    about:[]
  },
  {
        id:"12",
    title: "GitHub Copilot",
    slug: "github-copilot",
    type: "development",
    category: "Development",
    description:
      "AI coding assistance for faster development, refactoring, documentation, and daily engineering work.",
    price: 20,
    href: "/development/github-copilot",
    image: "/products/github-copilot.png",
    imageAlt: "GitHub Copilot AI coding product preview",
    accent: "bg-violet-500",
    originalPrice: 20,
    tags: ["AI", "Productivity"],
    about:[]
  },
];

export const productCategories = [
  ...Array.from(new Set(products.map((product) => product.category))),
];


export function getProduct(name: string) {
  return products.find((product) => product.slug ==name);
}

export function formatSegment(value: string) {
  return value
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
