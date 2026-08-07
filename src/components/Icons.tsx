import type React from "react";

// →
export const ArrowRightIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth={2}
			d="M14 5l7 7m0 0l-7 7m7-7H3"
		/>
	</svg>
);

// ←
export const ArrowLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth={2}
			d="M10 19l-7-7m0 0l7-7m-7 7h18"
		/>
	</svg>
);

// ＜
export const ChevronLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);

// ＞
export const ChevronRightIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

// ×
export const CloseIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth={1.5}
			d="M6 18L18 6M6 6l12 12"
		/>
	</svg>
);

// ✔︎
export const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth={2}
			d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
		/>
	</svg>
);

// ♡
export const HeartIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth={2}
			d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
		/>
	</svg>
);

// ❤︎
export const HeartSolidIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg fill="currentColor" viewBox="0 0 24 24" {...props}>
		<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
	</svg>
);

// 🛍️
export const ShoppingBagIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

// 🗑️
export const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" {...props}>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth={2}
			d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
		/>
	</svg>
);
