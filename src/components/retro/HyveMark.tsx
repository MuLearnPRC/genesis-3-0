import React from 'react';

interface HyveMarkProps {
  className?: string;
}

/**
 * Vectorised black HYVE wordmark converted from the official PNG logo.
 */
export const HyveMark: React.FC<HyveMarkProps> = ({ className = '' }) => (
  <svg
    className={`hyve-mark ${className}`.trim()}
    viewBox="0 0 1455 270"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <g fill="currentColor">
      <path d="M220,86L83,86L78,1L0,64L0,241L81,184L82,142L167,141L220,91Z" />
      <path d="M231,9L231,215L314,216L315,10Z" />
      <path d="M338,8L345,19L485,146L485,269L566,210L566,129L424,8Z" />
      <path d="M714,7L633,7L539,88L584,126L706,20Z" />
      <path d="M1137,7L1048,7L925,139L803,7L729,7L728,13L922,242Z" />
      <path d="M1003,219L1376,219L1435,172L1148,171L1223,87L1124,86Z" />
      <path d="M1136,64L1391,65L1454,8L1189,7Z" />
      <path d="M1195,147L1383,148L1435,97L1243,97Z" />
    </g>
  </svg>
);
