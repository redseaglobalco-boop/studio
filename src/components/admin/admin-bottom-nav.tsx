
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { adminNavItems } from "@/lib/data";
import { LayoutDashboard, ListOrdered, Tags, Users, Settings } from "lucide-react";

const icons: { [key: string]: React.ElementType } = {
  LayoutDashboard,
  ListOrdered,
  Tags,
  Users,
  Settings,
};

export function AdminBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 right-0 z-40 h-20 w-full border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sm:hidden">
      <div className="grid h-full max-w-lg grid-cols-5 mx-auto">
        {adminNavItems.map(({ href, label, icon }) => {
          const Icon = icons[icon];
          const isActive = pathname.startsWith(href);
          return (
            <Link key={label} href={href} className="inline-flex flex-col items-center justify-center px-2 hover:bg-muted group text-center">
              <Icon
                className={cn(
                  "w-6 h-6 mb-1 text-muted-foreground group-hover:text-primary",
                  isActive && "text-primary"
                )}
              />
              <span className={cn("text-[10px] leading-tight text-muted-foreground group-hover:text-primary", isActive && "text-primary")}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

    