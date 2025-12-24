import type { SVGProps } from "react";

export const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg width="120" height="40" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <g clipPath="url(#clip0_102_2)">
      <path d="M20 40C31.0457 40 40 31.0457 40 20C40 8.9543 31.0457 0 20 0C8.9543 0 0 8.9543 0 20C0 31.0457 8.9543 40 20 40Z" fill="hsl(var(--primary))"/>
      <path d="M20 30C25.5228 30 30 25.5228 30 20C30 14.4772 25.5228 10 20 10C14.4772 10 10 14.4772 10 20C10 25.5228 14.4772 30 20 30Z" fill="hsl(var(--accent))"/>
      <path d="M12.9291 20L20.0001 12.929L27.0712 20L20.0001 27.0711L12.9291 20Z" fill="hsl(var(--background))"/>
      <text x="48" y="27" fontFamily="Poppins, sans-serif" fontSize="20" fontWeight="600" fill="hsl(var(--primary))">درب البحر</text>
    </g>
    <defs>
      <clipPath id="clip0_102_2">
        <rect width="120" height="40" fill="white"/>
      </clipPath>
    </defs>
  </svg>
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
