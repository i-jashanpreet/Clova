import React from 'react';

// Common base for all garments to ensure consistent styling
const GarmentProps = {
  stroke: "#16382B",
  strokeWidth: "2",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const Hanger = ({ className = "" }) => (
  <svg width="40" height="24" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M20 2C20 2 17 2 17 6C17 10 20 10 20 10" {...GarmentProps} />
    <path d="M20 10L36 20C37.1046 20 38 20.8954 38 22H2C2 20.8954 2.89543 20 4 20L20 10Z" {...GarmentProps} fill="#EADFC8" />
  </svg>
);

export const Jacket = ({ className = "", fill = "#2F8F5B" }) => (
  <svg width="80" height="100" viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M25 10C35 5 45 5 55 10L75 25V40L65 35V95H15V35L5 40V25L25 10Z" fill={fill} {...GarmentProps} />
    <path d="M40 15V95M25 10L40 30L55 10" {...GarmentProps} />
    <circle cx="35" cy="40" r="2" fill="#16382B" />
    <circle cx="35" cy="60" r="2" fill="#16382B" />
    <circle cx="35" cy="80" r="2" fill="#16382B" />
  </svg>
);

export const Dress = ({ className = "", fill = "#E2704A" }) => (
  <svg width="70" height="110" viewBox="0 0 70 110" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M25 10C35 5 45 5 55 10C55 10 65 30 65 50C65 70 70 100 70 100H10C10 100 15 70 15 50C15 30 25 10 25 10Z" fill={fill} {...GarmentProps} />
    <path d="M25 10C25 10 20 20 20 30" {...GarmentProps} />
    <path d="M55 10C55 10 60 20 60 30" {...GarmentProps} />
    <path d="M15 50C30 55 50 55 65 50" {...GarmentProps} />
  </svg>
);

export const Jeans = ({ className = "", fill = "#6CB6E8" }) => (
  <svg width="60" height="120" viewBox="0 0 60 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M15 10H45L55 110H35L30 50L25 110H5L15 10Z" fill={fill} {...GarmentProps} />
    <path d="M30 10V50M20 10V20M40 10V20" {...GarmentProps} />
    <rect x="25" y="10" width="10" height="5" fill="#16382B" />
  </svg>
);

export const Tshirt = ({ className = "", fill = "#C5E063" }) => (
  <svg width="70" height="80" viewBox="0 0 70 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M25 10C35 15 45 15 55 10L70 25L60 35V75H20V35L10 25L25 10Z" fill={fill} {...GarmentProps} />
    <path d="M20 35C30 40 50 40 60 35" {...GarmentProps} strokeDasharray="2 4" />
  </svg>
);

export const Scarf = ({ className = "", fill = "#F2B632" }) => (
  <svg width="40" height="100" viewBox="0 0 40 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M15 10C25 5 35 15 30 25C25 35 15 40 15 60C15 80 15 95 15 95H25C25 95 25 80 25 60C25 40 35 35 40 25C45 15 35 5 25 10" fill={fill} {...GarmentProps} />
    <path d="M15 95V100M20 95V100M25 95V100" {...GarmentProps} />
  </svg>
);

export const Sneaker = ({ className = "", fill = "#9CCB3B" }) => (
  <svg width="70" height="40" viewBox="0 0 70 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M10 20C20 10 30 10 40 15C50 20 60 20 65 30C70 40 70 40 10 40C10 40 5 30 10 20Z" fill={fill} {...GarmentProps} />
    <path d="M10 40C10 40 5 30 10 20C15 10 25 10 35 15" {...GarmentProps} />
    <circle cx="30" cy="25" r="2" fill="#16382B" />
    <circle cx="40" cy="25" r="2" fill="#16382B" />
  </svg>
);

export const FoldedStack = ({ className = "" }) => (
  <svg width="88" height="64" viewBox="0 0 88 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Bottom layer */}
    <rect x="6" y="42" width="76" height="16" rx="5" fill="#6CB6E8" {...GarmentProps} />
    <path d="M22 42V58M66 42V58" {...GarmentProps} strokeDasharray="3 3" />
    {/* Middle layer */}
    <rect x="10" y="25" width="68" height="16" rx="5" fill="#C5E063" {...GarmentProps} />
    <path d="M26 25V41" {...GarmentProps} />
    {/* Top layer */}
    <rect x="14" y="8" width="60" height="16" rx="5" fill="#E2704A" {...GarmentProps} />
    <path d="M36 8C40 13 48 13 52 8" {...GarmentProps} />
  </svg>
);

export const SwapBox = ({ className = "" }) => (
  <svg width="78" height="64" viewBox="0 0 78 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="8" y="18" width="62" height="40" rx="6" fill="#EADFC8" {...GarmentProps} />
    <path d="M8 28H70" {...GarmentProps} />
    <path d="M28 18L32 8H46L50 18" fill="#F7F2E8" {...GarmentProps} />
    {/* Leaf mark */}
    <path d="M39 49C39 49 33 44 33 38C33 35 36 33 39 33C42 33 45 35 45 38C45 44 39 49 39 49Z" fill="#2F8F5B" {...GarmentProps} />
  </svg>
);
