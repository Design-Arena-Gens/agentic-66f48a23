const palette = [
  {
    name: "Navy Array",
    hex: "#071A3A",
    style: { background: "#071A3A" },
    lightText: true
  },
  {
    name: "Electric Cyan",
    hex: "#18C6FF",
    style: { background: "#18C6FF" },
    lightText: true
  },
  {
    name: "Orbit Orange",
    hex: "#FF7A1A",
    style: { background: "#FF7A1A" },
    lightText: true
  },
  {
    name: "Deep Space",
    hex: "#030712",
    style: {
      background: "linear-gradient(135deg, #030712 0%, rgba(24,198,255,0.2) 100%)"
    },
    lightText: true
  },
  {
    name: "Ionosphere Ice",
    hex: "#F5F9FF",
    style: { background: "#F5F9FF" },
    lightText: false
  }
];

export function BrandPalette() {
  return (
    <div className="palette">
      {palette.map((tone) => (
        <div
          key={tone.name}
          className={`swatch ${tone.lightText ? "dark" : ""}`}
          style={tone.style}
        >
          <span>{tone.name}</span>
          <span className="hex">{tone.hex}</span>
        </div>
      ))}
    </div>
  );
}
