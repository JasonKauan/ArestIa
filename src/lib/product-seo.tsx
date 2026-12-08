import type { Metadata } from "next";
import { PRODUCTS, type ProductSlug } from "./navigation";
import { PRODUCT_PAGES } from "./product-pages";
import { pageMetadata } from "./seo";

/** Metadados (título, descrição, canonical, Open Graph) de uma página de produto. */
export function productMetadata(slug: ProductSlug): Metadata {
  const product = PRODUCTS.find((p) => p.slug === slug);
  const page = PRODUCT_PAGES[slug];
  if (!product || !page) return {};

  return pageMetadata({
    title: `${product.name} — ${product.label}`,
    description: page.seoDescription,
    path: `/solucoes/${slug}`,
  });
}
