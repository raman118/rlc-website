import { useState } from "react";
import benchmark from "../data/benchmark.json";
const median = (values: number[]) =>
  [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
const players = [
  { id: "rlc-software", label: "RLC", ours: true },
  { id: "mpv-software", label: "mpv", ours: false },
  { id: "vlc-software", label: "VLC", ours: false },
];
export default function Benchmarks() {
  const [metric, setMetric] = useState<"memory" | "cpu">("memory");
  const values = players.map((p) => {
    const runs = benchmark.selected_runs.filter((r) => r.player === p.id);
    return {
      ...p,
      value: median(
        runs.map((r) =>
          metric === "memory" ? r.max_rss_kib / 1024 : r.cpu_percent,
        ),
      ),
    };
  });
  return (
    <div className="benchmark-chart">
      <div className="chart-heading">
        <span>
          {metric === "memory" ? "Median peak memory" : "Median process CPU"}
          <small>Lower is better</small>
        </span>
        <div className="segmented" role="group" aria-label="Benchmark metric">
          <button
            aria-pressed={metric === "memory"}
            onClick={() => setMetric("memory")}
          >
            Memory
          </button>
          <button
            aria-pressed={metric === "cpu"}
            onClick={() => setMetric("cpu")}
          >
            CPU
          </button>
        </div>
      </div>
      <div className="chart-rows" aria-live="polite">
        {values.map((p) => (
          <div className={`chart-row ${p.ours ? "ours" : ""}`} key={p.id}>
            <span className="chart-player">
              {p.ours && (
                <img src="/assets/rlc-icon.svg" width="24" height="24" alt="" />
              )}
              {p.label}
            </span>
            <div className="bar-track" aria-hidden="true">
              <div
                className="bar"
                style={{
                  width: `${(p.value / (metric === "memory" ? 340 : 40)) * 100}%`,
                }}
              />
            </div>
            <span className="chart-value">
              {p.value.toFixed(metric === "memory" ? 1 : 2)}
              <small>{metric === "memory" ? " MiB" : "%"}</small>
            </span>
          </div>
        ))}
      </div>
      <div className="chart-axis">
        <span>0</span>
        <span>{metric === "memory" ? "340 MiB" : "40% · 100% = one core"}</span>
      </div>
      <p className="chart-note">
        RLC used less peak memory and more CPU in these runs. Results apply to
        this clip and setup.
      </p>
    </div>
  );
}
