import { SidebarNav } from "@/components/admin/sidebar-nav";
import { AdminBottomNav } from "@/components/admin/admin-bottom-nav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {

  return (
    <div className="min-h-screen w-full bg-muted/40">
      <aside className="fixed inset-y-0 right-0 z-10 hidden w-64 flex-col border-l bg-background sm:flex">
        <SidebarNav />
      </aside>
      <div className="flex flex-col sm:pr-64">
        <main className="flex-1 p-4 sm:px-6 sm:py-6 pb-24 sm:pb-6">{children}</main>
      </div>
      <AdminBottomNav />
    </div>
  );
}

    