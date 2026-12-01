import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Play,
  Captions,
  Cpu,
  AudioLines,
  Blocks,
  Check,
  Keyboard,
} from "lucide-react";
const features = [
  {
    title: "Press play. Settle in.",
    label: "Playback",
    icon: Play,
    text: "Local video and audio, a proper seek bar, playlists, and fullscreen. The essentials, right where you need them.",
    details: ["Local audio & video", "M3U / M3U8 playlists", "Drag and drop"],
    visual: "playback",
  },
  {
    title: "Never miss a word.",
    label: "Subtitles",
    icon: Captions,
    text: "Bring your external SRT or ASS/SSA subtitles, or select an embedded text track. Cues follow the media clock through playback and seeks.",
    details: [
      "External & embedded text",
      "SRT · ASS · SSA",
      "libass rendering",
    ],
    visual: "subtitles",
  },
  {
    title: "A little help from hardware.",
    label: "Acceleration",
    icon: Cpu,
    text: "Optional VAAPI decoding on Linux, enabled at build time. Unsupported devices or codecs fall back to software. Hardware frames are downloaded before presentation.",
    details: [
      "Optional VAAPI feature",
      "Software fallback",
      "Not a zero-copy pipeline",
    ],
    visual: "hardware",
  },
  {
    title: "One clock. In concert.",
    label: "Synchronization",
    icon: AudioLines,
    text: "Audio leads when present. Video is scheduled against the media clock; video-only files use a monotonic clock. Physical output latency remains unmeasured.",
    details: [
      "Audio-based media clock",
      "Pause & seek generations",
      "Bounded media queues",
    ],
    visual: "sync",
  },
  {
    title: "Rust at the core.",
    label: "Architecture",
    icon: Blocks,
    text: "Seven focused library crates, one clear media pipeline. FFmpeg handles decoding behind Rust interfaces; wgpu presents the picture and cpal delivers audio.",
    details: [
      "Backend-independent core",
      "Separate decode workers",
      "Documented FFI boundaries",
    ],
    visual: "rust",
  },
];
export default function FeatureExplorer() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const f = features[active];
  return (
    <div className="feature-explorer">
      <div
        className="feature-tabs"
        role="tablist"
        aria-label="Explore RLC features"
      >
        {features.map((f, i) => (
          <button
            key={f.label}
            id={`feature-tab-${i}`}
            role="tab"
            aria-selected={i === active}
            aria-controls="feature-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              let next = i;
              if (e.key === "ArrowRight") next = (i + 1) % features.length;
              else if (e.key === "ArrowLeft")
                next = (i + features.length - 1) % features.length;
              else if (e.key === "Home") next = 0;
              else if (e.key === "End") next = features.length - 1;
              else return;
              e.preventDefault();
              setActive(next);
              document.getElementById(`feature-tab-${next}`)?.focus();
            }}
          >
            <f.icon size={18} />
            {f.label}
          </button>
        ))}
      </div>
      <div
        id="feature-panel"
        role="tabpanel"
        aria-labelledby={`feature-tab-${active}`}
        tabIndex={0}
        className="feature-panel"
      >
        <AnimatePresence mode="wait">
          <motion.div
            className="feature-content"
            key={active}
            initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: reduced ? 1 : 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="feature-copy">
              <span className="eyebrow">THE LITTLE THINGS, CONSIDERED</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <ul>
                {f.details.map((d) => (
                  <li key={d}>
                    <Check size={16} />
                    {d}
                  </li>
                ))}
              </ul>
              <a
                className="text-link"
                href={`/docs/${active === 4 ? "development" : "usage"}/`}
              >
                Explore the documentation
              </a>
            </div>
            <div className={`feature-visual ${f.visual}`} aria-hidden="true">
              {active === 0 ? (
                <>
                  <div className="mini-media">
                    <img src="/assets/still.svg" alt="" loading="lazy" />
                    <span>
                      <Play size={22} fill="currentColor" />
                    </span>
                  </div>
                  <div className="shortcut">
                    <Keyboard size={17} />
                    <span>A few keys. Total control.</span>
                    <kbd>Space</kbd>
                    <kbd>F</kbd>
                  </div>
                </>
              ) : active === 1 ? (
                <>
                  <div className="subtitle-art">
                    <img src="/assets/still.svg" alt="" loading="lazy" />
                    <span>Find your next horizon.</span>
                  </div>
                  <div className="track-row">
                    <Captions size={20} />
                    <span>Text subtitles</span>
                    <span className="accent">SRT / ASS / SSA</span>
                  </div>
                </>
              ) : active === 2 ? (
                <div className="pipeline">
                  <div className="chip">
                    <Cpu size={42} />
                    <span>VAAPI</span>
                  </div>
                  <div className="pipeline-line" />
                  <span>Decode → Download → wgpu</span>
                  <small>Optional Linux hardware decoding</small>
                </div>
              ) : active === 3 ? (
                <div className="sync-art">
                  <div className="waveform">
                    {Array.from({ length: 38 }, (_, i) => (
                      <i
                        key={i}
                        style={{
                          height: `${14 + Math.abs(Math.sin(i * 1.7)) * 57}px`,
                        }}
                      />
                    ))}
                  </div>
                  <div className="clock-line" />
                  <span>Audio clock</span>
                  <div className="video-frames">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <small>Video follows the media timeline</small>
                </div>
              ) : (
                <div className="architecture-art">
                  <span className="code-label">RUST WORKSPACE</span>
                  <div className="core-chip">rlc-core</div>
                  <div className="crate-grid">
                    <span>demux</span>
                    <span>codec</span>
                    <span>audio</span>
                    <span>video</span>
                    <span>subs</span>
                    <span>player</span>
                  </div>
                  <small>Focused crates. Explicit boundaries.</small>
                </div>
              )}
              <span className="visual-caption">
                {active < 2
                  ? "Illustrative media · original RLC website artwork"
                  : "Architecture illustration"}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
