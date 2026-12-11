import { Metadata } from "next";
import AdminLayout from "../layout";
import { CategoryListClient } from "./CategoryListClient";

export const metadata: Metadata = {
  title: "Categories — Admin Dashboard",
  description: "Manage product categories",
  robots: { index: false, follow: false },
};

export default function CategoriesPage() {
  return (
    <AdminLayout>
      <CategoryListClient />
    </AdminLayout>
  );
}
