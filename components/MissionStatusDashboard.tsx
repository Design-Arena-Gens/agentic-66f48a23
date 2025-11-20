const missionMetrics = [
  {
    label: "Launch Window",
    value: "T-02:37:42",
    detail: "All systems optimal for primary window."
  },
  {
    label: "Telemetry",
    value: "Live | 4.7 Gbps",
    detail: "Encrypted downlink connected to STN-04."
  },
  {
    label: "Orbital Corridor",
    value: "Sun-Sync 505 km",
    detail: "Inclination 97.6°, azimuth 168°."
  },
  {
    label: "Propellant",
    value: "92%",
    detail: "RP-1 / LOX tanks stabilized at cryo temps."
  }
];

const timelineEntries = [
  {
    time: "11:05 UTC",
    title: "Payload Integration Complete",
    description: "Micro-satellite secured to deployer rail. Redundant clamps verified."
  },
  {
    time: "12:20 UTC",
    title: "Weather Go",
    description: "Upper-level winds at 35 m/s — green. Cumulus rule clear."
  },
  {
    time: "13:00 UTC",
    title: "Communications Sync",
    description: "All ground stations locked on primary frequency 8.2 GHz."
  },
  {
    time: "13:45 UTC",
    title: "Final Go/No-Go",
    description: "Flight, Guidance, Comms, and Range report GO for launch."
  }
];

const subsystems = [
  {
    name: "Flight Dynamics",
    status: "Nominal",
    summary: "Guidance solution synced with orbital corridor; adaptive burn model armed."
  },
  {
    name: "Communications",
    status: "Amplified",
    summary: "Phased array optimized for synchronous relay. Laser uplink calibrating."
  },
  {
    name: "Payload",
    status: "Sealed",
    summary: "Thermal systems maintaining 18°C. Redundant sensors online."
  }
];

export function MissionStatusDashboard() {
  return (
    <section>
      <span className="pill">Live Mission Status</span>
      <h2>Mission Control Overview</h2>
      <p>
        Real-time telemetry visualization designed for rapid scanning and decisive action. The
        interface layers mission-critical signals with orbital projections and subsystems health
        indicators.
      </p>
      <div className="divider" />
      <div className="status-grid">
        {missionMetrics.map((metric) => (
          <div key={metric.label} className="status-card">
            <span className="tag">{metric.label}</span>
            <span className="status-value">{metric.value}</span>
            <span className="status-subtitle">{metric.detail}</span>
          </div>
        ))}
      </div>
      <div className="divider" />
      <div className="grid two">
        <div className="surface-light">
          <h3>Subsystem Pulse</h3>
          <p>
            The dashboard elevates priority signals using an orange energy accent, while steady-state
            systems remain in cyan. Each card supports drill-down overlays for engineers and public
            observers.
          </p>
          <div className="timeline">
            {subsystems.map((system) => (
              <div key={system.name} className="timeline-entry">
                <h3>{system.name}</h3>
                <span className="status-subtitle">{system.status}</span>
                <p>{system.summary}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="surface-light">
          <h3>Launch Countdown Feed</h3>
          <p>
            Time-coded events keep teams synchronized across launch phases. The visual rhythm echoes
            the logo&apos;s waveform, reinforcing brand cohesion.
          </p>
          <div className="timeline">
            {timelineEntries.map((entry) => (
              <div key={entry.time} className="timeline-entry">
                <h3>
                  {entry.time} — {entry.title}
                </h3>
                <p>{entry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
