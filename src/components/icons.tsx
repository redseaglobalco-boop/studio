import type { SVGProps } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export const Logo = ({ className, ...props }: { className?: string; width?: number; height?: number, alt?: string }) => (
    <Image
      src="/logo.svg"
      alt={props.alt || "Red Sea Global Logo"}
      width={props.width || 140}
      height={props.height || 35}
      className={cn(className)}
      priority
    />
);


export const KaabaIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4 4h16v16H4z" />
    <path d="M12 18v-6" />
    <path d="M12 2v2" />
    <path d="M18 12h-6" />
    <path d="M6 12h2" />
    <path d="M22 12h-2" />
    <path d="M12 22v-2" />
    <path d="M7.75 7.75l1.42 1.42" />
    <path d="M14.83 14.83l1.42 1.42" />
    <path d="M7.75 16.25l1.42-1.42" />
    <path d="M14.83 9.17l1.42-1.42" />
  </svg>
);
