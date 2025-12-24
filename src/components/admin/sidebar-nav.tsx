"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { adminNavItems } from "@/lib/data";
import { LayoutDashboard, ListOrdered, Tags, Users, Settings, LogOut } from "lucide-react";
import { Logo } from "../icons";

const icons: { [key: string]: React.ElementType } = {
  LayoutDashboard,
  ListOrdered,
  Tags,
  Users,
  Settings,
};

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="p-4">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
           <div className="bg-primary-foreground p-2 rounded-lg">
             <Logo className="h-8 w-auto" />
           </div>
        </Link>
      </div>
      <nav className="flex-1 space-y-2 px-4">
        {adminNavItems.map((item) => {
          const Icon = icons[item.icon];
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={pathname === item.href ? "secondary" : "ghost"}
                className="w-full justify-start gap-2"
              >
                {Icon && <Icon className="h-4 w-4" />}
                {item.label}
              </Button>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto p-4">
        <Link href="/admin/login">
            <Button variant="ghost" className="w-full justify-start gap-2">
                <LogOut className="h-4 w-4" />
                تسجيل الخروج
            </Button>
        </Link>
      </div>
    </div>
  );
}

    