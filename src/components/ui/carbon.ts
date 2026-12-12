"use client";

// Carbon components ship without a "use client" directive. Re-exporting them from this
// client boundary lets Server Components import and render them directly.
export {
  Breadcrumb,
  BreadcrumbItem,
  Column,
  Grid,
  Heading,
  Search,
  SkeletonPlaceholder,
  SkeletonText,
  Tag,
  Theme,
  Tile,
} from "@carbon/react";
