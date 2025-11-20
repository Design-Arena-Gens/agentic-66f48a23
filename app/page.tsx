import { BrandPalette } from "@/components/BrandPalette";
import { LogoMark } from "@/components/LogoMark";
import { MissionStatusDashboard } from "@/components/MissionStatusDashboard";
import { PosterPreview } from "@/components/PosterPreview";

export default function Home() {
  return (
    <main>
      <section>
        <span className="pill">Brand System</span>
        <h1>ASTRO-LINK Identity Launch Kit</h1>
        <p>
          The ASTRO-LINK brand blends orbital precision with intelligent communications. A luminous
          cyan signal arcs through deep-space navy, punctuated by an energetic orange accent to mark
          moments of thrust and discovery.
        </p>
        <div className="divider" />
        <div className="logo-board">
          <div className="logo-lockups">
            <div className="variant">
              <LogoMark />
            </div>
            <div className="variant light">
              <LogoMark variant="light" />
            </div>
          </div>
          <p>
            The geometrics originate from overlapping orbital paths and signal propagation. The mark
            scales cleanly from 24px app icons to 8m launch gantry signage, maintaining clarity in
            both light and dark environments.
          </p>
        </div>
        <div className="divider" />
        <BrandPalette />
      </section>
      <section>
        <span className="pill">Campaign Visual</span>
        <h2>Mission Announcement Poster</h2>
        <p>
          Futuristic gradients, orbit tracers, and a confident rocket silhouette dramatize the leap
          into orbital communications. The composition channels upward momentum, guiding focus to the
          launch headline.
        </p>
        <div className="divider" />
        <PosterPreview />
      </section>
      <MissionStatusDashboard />
    </main>
  );
}
