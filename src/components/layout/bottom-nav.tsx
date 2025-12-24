"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Plane, Bus, User } from "lucide-react";
import { KaabaIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/flights", label: "طيران", icon: Plane },
  { href: "/transport", label: "نقل", icon: Bus },
  { href: "/hajj-umrah", label: "حج وعمرة", icon: KaabaIcon },
  { href: "/account", label: "حسابي", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 right-0 z-40 h-20 w-full border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
      <div className="grid h-full max-w-lg grid-cols-5 mx-auto">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link key={label} href={href} className="inline-flex flex-col items-center justify-center px-5 hover:bg-muted group">
              <Icon
                className={cn(
                  "w-6 h-6 mb-1 text-muted-foreground group-hover:text-primary",
                  isActive && "text-primary"
                )}
              />
              <span className={cn("text-xs text-muted-foreground group-hover:text-primary", isActive && "text-primary")}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
