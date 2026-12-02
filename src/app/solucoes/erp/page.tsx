import { ProductPageView } from "@/components/products/ProductPageView";
import { productMetadata } from "@/lib/product-seo";

export const metadata = productMetadata("erp");

export default function Page() {
  return <ProductPageView slug="erp" />;
}