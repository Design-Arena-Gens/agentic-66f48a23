export function PosterPreview() {
  return (
    <div className="poster">
      <div className="poster-visual">
        <div className="poster-stars" />
        <div className="poster-orbits" />
        <div className="poster-rocket">
          <svg viewBox="0 0 120 260" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient
                id="rocketBody"
                x1="50%"
                y1="0%"
                x2="50%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#F5F9FF" />
                <stop offset="100%" stopColor="#A9C7FF" />
              </linearGradient>
              <linearGradient
                id="finGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FF7A1A" />
                <stop offset="100%" stopColor="#FFB15D" />
              </linearGradient>
            </defs>
            <path
              d="M60 10c22 32 32 61 32 96s-10 64-32 104C38 170 28 135 28 106c0-31 10-64 32-96Z"
              fill="url(#rocketBody)"
              stroke="#0B1224"
              strokeWidth="2.5"
            />
            <ellipse
              cx="60"
              cy="82"
              rx="16"
              ry="18"
              fill="#071A3A"
              stroke="#18C6FF"
              strokeWidth="2"
            />
            <path
              d="M28 150c-10 12-16 28-16 46 8-8 18-12 32-13m60-33c10 12 16 28 16 46-8-8-18-12-32-13"
              fill="url(#finGradient)"
              stroke="#0B1224"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="poster-thruster" />
        <div className="poster-clouds" />
      </div>
      <div className="poster-content">
        <span className="poster-title">Micro-Satellite Launch</span>
        <span className="poster-headline">
          ASTRO-LINK: Connecting Tomorrow, Today.
        </span>
        <p className="poster-subtext">
          Witness a new era of resilient orbital communication with the ASTRO-LINK
          micro-satellite constellation.
        </p>
      </div>
    </div>
  );
}
