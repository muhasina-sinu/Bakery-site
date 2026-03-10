import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Menu | Sweet Crumbs Bakery",
  description:
    "Browse our full menu of freshly baked cakes, pastries, breads, and cookies. Made daily with premium ingredients.",
};

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
