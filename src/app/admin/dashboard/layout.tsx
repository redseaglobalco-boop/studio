import { SidebarNav } from "@/components/admin/sidebar-nav";
import { AdminBottomNav } from "@/components/admin/admin-bottom-nav";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";


export default function DashboardLayout({ children }: { children: React.ReactNode }) {

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-l md:block">
        <SidebarNav />
      </div>
      <div className="flex flex-col">
         <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
            <Sheet>
                <SheetTrigger asChild>
                    <Button
                    variant="outline"
                    size="icon"
                    className="shrink-0 md:hidden"
                    >
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="right" className="flex flex-col p-0">
                    <SheetHeader className="p-4 border-b">
                        <SheetTitle>القائمة</SheetTitle>
                    </SheetHeader>
                    <div className="flex-1 overflow-y-auto">
                      <SidebarNav />
                    </div>
                </SheetContent>
            </Sheet>
            <div className="w-full flex-1">
                 {/* Can add a search bar here */}
            </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 pb-20 md:pb-6">
            {children}
        </main>
        <AdminBottomNav />
      </div>
    </div>
  );
}
