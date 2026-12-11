import { Metadata } from "next";
import AdminLayout from "../layout";
import { ImageListClient } from "./ImageListClient";

export const metadata: Metadata = {
  title: "Image Management — Admin Dashboard",
  description: "Manage product images in the A.M. Trading catalogue",
  robots: { index: false, follow: false },
};

export default function ImagesPage() {
  return (
    <AdminLayout>
      <ImageListClient />
    </AdminLayout>
  );
}
