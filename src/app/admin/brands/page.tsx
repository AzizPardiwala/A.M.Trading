import { Metadata } from "next";
import AdminLayout from "../layout";
import { BrandListClient } from "./BrandListClient";

export const metadata: Metadata = {
  title: "Brands — Admin Dashboard",
  description: "Manage product brands",
  robots: { index: false, follow: false },
};

export default function BrandsPage() {
  return (
    <AdminLayout>
      <BrandListClient />
    </AdminLayout>
  );
}
