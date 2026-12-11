import { Metadata } from "next";
import AdminLayout from "../layout";
import { ProductListClient } from "./ProductListClient";

export const metadata: Metadata = {
  title: "Products — Admin Dashboard",
  description: "Manage products in the A.M. Trading catalogue",
  robots: { index: false, follow: false },
};

export default function ProductsPage() {
  return (
    <AdminLayout>
      <ProductListClient />
    </AdminLayout>
  );
}
