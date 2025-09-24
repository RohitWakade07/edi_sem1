import type { SVGProps } from 'react';

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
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
      <path d="M7 20h10" />
      <path d="M12 4v16" />
      <path d="M14 12c-2-2.5-3.5-5-5-5" />
      <path d="M10 12c2-2.5 3.5-5 5-5" />
      <path d="M14 16c-2-2.5-3.5-5-5-5" />
      <path d="M10 16c2-2.5 3.5-5 5-5" />
    </svg>
  ),
};
