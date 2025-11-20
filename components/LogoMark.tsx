type LogoMarkProps = {
  variant?: "standard" | "light";
};

export function LogoMark({ variant = "standard" }: LogoMarkProps) {
  const isLight = variant === "light";
  const waveGradientId = isLight ? "wave-light" : "wave-dark";

  return (
    <svg
      width="220"
      height="64"
      viewBox="0 0 220 64"
      role="img"
      aria-labelledby="astroLinkLogo"
    >
      <title id="astroLinkLogo">ASTRO-LINK logo</title>
      <defs>
        <linearGradient
          id={waveGradientId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor={isLight ? "#071A3A" : "#18C6FF"} />
          <stop offset="100%" stopColor="#FF7A1A" />
        </linearGradient>
      </defs>
      <g fill="none" fillRule="evenodd">
        <path
          d="M50 10c6 7.5 10 18.5 10 30 0 1.6-.07 3.2-.2 4.7"
          stroke={`url(#${waveGradientId})`}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M28 10c4.5 5.4 7.5 13.8 7.5 23 0 8.8-2.6 16.7-6.7 22.1"
          stroke={`url(#${waveGradientId})`}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M6 10c3 3.8 5 9.9 5 17 0 7.1-2 13.5-5 17.2"
          stroke={`url(#${waveGradientId})`}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="m63 3 12 12-12 12"
          stroke={isLight ? "#071A3A" : "#18C6FF"}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="75"
          cy="15"
          r="4"
          fill={isLight ? "#FF7A1A" : "#FF7A1A"}
        />
        <text
          x="96"
          y="40"
          fill={isLight ? "#071A3A" : "#F5F9FF"}
          fontSize="32"
          fontWeight="600"
          letterSpacing="3"
        >
          ASTRO
        </text>
        <text
          x="96"
          y="60"
          fill={isLight ? "#18C6FF" : "#18C6FF"}
          fontSize="18"
          letterSpacing="8"
        >
          LINK
        </text>
      </g>
    </svg>
  );
}
