import { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import AdminLayout from "./layout";
import { Package, MessageCircle, Tags, Image as LucideImage, Plus, ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Admin Dashboard - A.M. Trading",
  description: "A.M. Trading Admin Dashboard",
  robots: { index: false, follow: false },
};

interface StatCardProps {
  title: string;
  value: string | number;
  icon: "Package" | "MessageCircle" | "Tags" | "Image";
  trend: string;
  trendColor: string;
}

const STAT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Package: () => <Package className="h-5 w-5" />,
  MessageCircle: () => <MessageCircle className="h-5 w-5" />,
  Tags: () => <Tags className="h-5 w-5" />,
  Image: () => <LucideImage className="h-5 w-5" />,
};

function StatCard({ title, value, icon, trend, trendColor }: StatCardProps) {
  const Icon = STAT_ICONS[icon] || STAT_ICONS.Package;

  return (
    <div className="bg-surface-elevated rounded-2xl p-6 border border-border-light">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <Icon className="h-5 w-5" />
          </div>
          <span className="text-body-sm font-medium text-text-primary">{title}</span>
        </div>
        <span className={`text-xs font-medium ${trendColor}`}>{trend}</span>
      </div>
      <div className="text-display font-semibold text-text-primary">{value}</div>
    </div>
  );
}

interface QuickActionCardProps {
  title: string;
  description: string;
  icon: "Plus" | "Tags" | "Image" | "MessageCircle";
  href: string;
  color: "primary" | "accent";
}

const QUICK_ACTION_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Plus: () => <Plus className="h-5 w-5" />,
  Tags: () => <Tags className="h-5 w-5" />,
  Image: () => <LucideImage className="h-5 w-5" />,
  MessageCircle: () => <MessageCircle className="h-5 w-5" />,
};

function QuickActionCard({ title, description, icon: IconName, href, color }: QuickActionCardProps) {
  const Icon = QUICK_ACTION_ICONS[IconName] || QUICK_ACTION_ICONS.Plus;

  return (
    <Link
      href={href}
      className="group flex flex-col p-6 bg-surface-elevated rounded-2xl border border-border-light hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className={color === "primary" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"}>
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-heading-3 font-semibold text-text-primary">{title}</h3>
      </div>
      <p className="text-body-sm text-text-muted">{description}</p>
      <div className="mt-4 flex items-center gap-2 text-primary font-medium text-body-sm group-hover:gap-3 transition-all">
        <span>Get started</span>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </div>
    </Link>
  );
}

export default async function AdminDashboardPage() {
  const user = await (async () => {
    const { getCurrentUser } = await import("@/lib/auth");
    return getCurrentUser();
  })();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-heading-1 font-semibold text-text-primary">Dashboard</h1>
          <p className="text-body text-text-secondary mt-1">
            Welcome back, {user?.email?.split("@")[0] || "Admin"}. Here&apos;s an overview of your store.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Products"
            value="8"
            icon="Package"
            trend="+2 this month"
            trendColor="success"
          />
          <StatCard
            title="Active Enquiries"
            value="0"
            icon="MessageCircle"
            trend="No new enquiries"
            trendColor="text-text-muted"
          />
          <StatCard
            title="Categories"
            value="7"
            icon="Tags"
            trend="+1 this month"
            trendColor="success"
          />
          <StatCard
            title="Brands"
            value="7"
            icon="Image"
            trend="+1 this month"
            trendColor="success"
          />
        </div>
        <div className="space-y-6">
          <section aria-labelledby="quick-actions-heading">
            <h2 className="text-heading-3 font-semibold text-text-primary mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <QuickActionCard
                title="Add Product"
                description="Create a new product listing"
                icon="Plus"
                href="/admin/products/new"
                color="primary"
              />
              <QuickActionCard
                title="Add Category"
                description="Create a new product category"
                icon="Tags"
                href="/admin/categories/new"
                color="accent"
              />
              <QuickActionCard
                title="Add Brand"
                description="Add a new brand"
                icon="Image"
                href="/admin/brands/new"
                color="accent"
              />
              <QuickActionCard
                title="View Enquiries"
                description="Manage customer enquiries"
                icon="MessageCircle"
                href="/admin/enquiries"
                color="primary"
              />
            </div>
          </section>
          <section aria-labelledby="recent-activity-heading">
            <div className="flex items-center justify-between mb-6">
              <h2 id="recent-activity-heading" className="text-heading-3 font-semibold text-text-primary">Recent Enquiries</h2>
              <a href="/admin/enquiries" className="text-body-sm text-primary hover:underline">View all</a>
            </div>
            <div className="bg-surface-elevated rounded-2xl border border-border-light overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border-light">
                    <th className="text-left p-4 text-body-sm font-medium text-text-muted">Customer</th>
                    <th className="text-left p-4 text-body-sm font-medium text-text-muted">Products</th>
                    <th className="text-left p-4 text-body-sm font-medium text-text-muted">Status</th>
                    <th className="text-left p-4 text-body-sm font-medium text-text-muted">Date</th>
                    <th className="w-24"></th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border-light hover:bg-surface">
                    <td className="p-4">
                      <div>
                        <p className="text-body font-medium text-text-primary">John Smith</p>
                        <p className="text-body-sm text-text-muted">john@smithbakery.co.uk</p>
                      </div>
                    </td>
                    <td className="p-4 text-body text-text-secondary">Syrups, Cream</td>
                    <td className="p-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">New</span>
                    </td>
                    <td className="text-body-sm text-text-muted">2 hours ago</td>
                    <td className="text-right pr-4"><a href="/admin/enquiries/1" className="text-body-sm text-primary hover:underline">View</a></td>
                  </tr>
                  <tr>
                    <td className="p-4 text-body-sm text-text-muted text-center" colSpan={5}>No enquiries yet. New enquiries will appear here.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
      </AdminLayout>
    );
  }
