// SvgFilters.tsx
export const SvgFilters = () => (
  <svg className="svg-defs">
    <defs>
      {/* Curved clip-path */}
      <clipPath id="waveClip" clipPathUnits="objectBoundingBox">
        <path d="M0,0.1 C0.4,0.1 0.6,0 1,0 V1 H0 V0.1" />
      </clipPath>
      
      {/* Soft edge mask */}
      <mask id="waveMask">
        <rect width="1" height="1" fill="white" />
        <path 
          d="M0,0.15 C0.3,0.05 0.7,0.05 1,0.15 V1 H0" 
          fill="black" 
          stroke="black"
          stroke-width="0.03"
        />
      </mask>
    </defs>
  </svg>
);