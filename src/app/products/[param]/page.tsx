import { Suspense } from "react";

import {
  ProductDetail,
  ProductDetailSkeleton,
} from "@/components/product/product-detail";

export default function ProductPage({
  params,
}: PageProps<"/products/[param]">) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <Product params={params} />
    </Suspense>
  );
}

async function Product({
  params,
}: {
  params: PageProps<"/products/[param]">["params"];
}) {
  const { param: slug } = await params;

  return <ProductDetail slug={slug} />;
}
