import { useId, useState } from "react";
import {
  AudioLines,
  Blocks,
  Captions,
  Check,
  Cpu,
  Keyboard,
  Layers2,
  ListVideo,
  Play,
} from "lucide-react";

const darkCapture = "/assets/rlc-interface.webp";
const lightCapture = "/assets/rlc-interface-light.webp";

const features = [
  {
    id: "playback",
    label: "Playback",
    title: "All the controls, within reach",
    icon: Play,
    text: "Play local video and audio. Seek, adjust volume or speed, and switch to fullscreen from a dock that hides during playback after inactivity.",
    details: [
      "Local files and drag and drop",
      "Audio track selection",
      "0.5× to 2× playback speed",
    ],
    guide: { slug: "usage/#shortcuts", label: "Playback and shortcuts" },
    caption: "Linux development build · playback dock detail",
  },
  {
    id: "glass",
    label: "Glass interface",
    title: "Glass shaped by the picture",
    icon: Layers2,
    text: "The floating dock samples the video behind it. Follow your system appearance or choose light or dark in settings.",
    details: [
      "Light and dark appearances",
      "Reduced motion and transparency",
      "High contrast setting",
    ],
    guide: {
      slug: "usage/#configuration",
      label: "Player appearance settings",
    },
    caption: "Linux development build · appearance comparison",
  },
  {
    id: "subtitles",
    label: "Subtitles",
    title: "Embedded and external text",
    icon: Captions,
    text: "Select an embedded text track from the dock, or open a subtitle file. Cues follow the media timeline as you play and seek.",
    details: [
      "SRT, ASS and SSA",
      "External subtitle file picker",
      "Text rendering through libass",
    ],
    guide: { slug: "usage/#subtitles", label: "Subtitle and track guide" },
    caption: "Linux development build · subtitle playback",
  },
  {
    id: "playlist",
    label: "Playlist",
    title: "A queue for local media",
    icon: ListVideo,
    text: "Open an M3U or M3U8 playlist of local files. Choose an entry from the queue or let playback advance at the end of a file.",
    details: [
      "Previous and next controls",
      "Paths relative to the playlist",
      "Repeat through configuration",
    ],
    guide: { slug: "usage/#playlists", label: "Playlist guide" },
    caption: "Linux development build · playlist queue",
  },
  {
    id: "sync",
    label: "Synchronization",
    title: "One timeline for audio and video",
    icon: AudioLines,
    text: "When a file has audio, the player uses audio timing to schedule video. Video-only playback uses a monotonic clock.",
    details: [
      "Audio-led scheduling",
      "Pause freezes the clock",
      "Physical output latency remains unmeasured",
    ],
    guide: {
      slug: "development/#media-pipeline",
      label: "Media pipeline guide",
    },
    caption: "Diagram · video frames scheduled against the audio clock",
  },
  {
    id: "hardware",
    label: "Acceleration",
    title: "Optional decoding on Linux",
    icon: Cpu,
    text: "Build with VAAPI for hardware decoding on compatible devices. Unsupported devices and codecs use software decoding.",
    details: [
      "VAAPI enabled at build time",
      "Software decoding fallback",
      "Decoded frames pass through system memory",
    ],
    guide: {
      slug: "troubleshooting/#hardware-decoding",
      label: "Hardware decoding guide",
    },
    caption: "Diagram · hardware decoding and frame transfer",
  },
  {
    id: "rust",
    label: "Architecture",
    title: "Rust at the core.",
    icon: Blocks,
    text: "Seven Rust libraries divide the work. FFmpeg demuxes and decodes, wgpu presents video, and cpal delivers audio.",
    details: [
      "Backend-independent core",
      "Separate decode workers",
      "Bounded audio and video queues",
    ],
    guide: {
      slug: "development/#architecture",
      label: "Architecture and source build",
    },
    caption: "Diagram · the seven RLC library crates",
  },
] as const;

type Feature = (typeof features)[number];

type Appearance = "System" | "Light" | "Dark";

function Capture({
  src,
  alt,
  automaticLight = false,
}: {
  src: string;
  alt: string;
  automaticLight?: boolean;
}) {
  return (
    <div className="feature-capture">
      <picture>
        {automaticLight && (
          <source media="(prefers-color-scheme: light)" srcSet={lightCapture} />
        )}
        <img src={src} alt={alt} width={960} height={540} loading="lazy" />
      </picture>
    </div>
  );
}

function AppearanceComparison() {
  const [appearance, setAppearance] = useState<Appearance>("System");
  return (
    <>
      <Capture
        src={appearance === "Light" ? lightCapture : darkCapture}
        alt="RLC's translucent playback dock over the desert artwork."
        automaticLight={appearance === "System"}
      />
      <div
        className="feature-appearances segmented"
        role="group"
        aria-label="Compare captured appearances"
      >
        {(["System", "Light", "Dark"] as const).map((scheme) => (
          <button
            key={scheme}
            type="button"
            aria-pressed={scheme === appearance}
            onClick={() => setAppearance(scheme)}
          >
            {scheme}
          </button>
        ))}
      </div>
    </>
  );
}

function FeatureVisual({ feature }: { feature: Feature }) {
  switch (feature.id) {
    case "playback":
      return (
        <Capture
          src={darkCapture}
          automaticLight
          alt="RLC's playback dock with the timeline, volume, five-second skips, pause button and track selectors."
        />
      );
    case "glass":
      return <AppearanceComparison />;
    case "subtitles":
      return (
        <Capture
          src="/assets/rlc-interface-subtitles.webp"
          alt="RLC showing the subtitle “The last light crosses the dunes” above the playback dock."
        />
      );
    case "playlist":
      return (
        <Capture
          src="/assets/rlc-interface-queue.webp"
          alt="RLC with the playlist queue open alongside the current video."
        />
      );
    case "sync":
      return (
        <div className="sync-art" aria-hidden="true">
          <div className="waveform">
            {[
              15, 27, 44, 62, 47, 28, 42, 57, 68, 36, 53, 61, 41, 22, 34, 52,
              40, 18,
            ].map((height, index) => (
              <i key={index} style={{ height: `${height}px` }} />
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
          <small>Scheduled video frames</small>
        </div>
      );
    case "hardware":
      return (
        <div className="pipeline" aria-hidden="true">
          <div className="chip">
            <Cpu size={36} />
            <span>VAAPI</span>
          </div>
          <div className="pipeline-line" />
          <span>Decode → System memory → wgpu</span>
          <small>Optional Linux path</small>
        </div>
      );
    case "rust":
      return (
        <div className="architecture-art">
          <div className="core-chip">rlc-core</div>
          <div className="crate-grid">
            <span>demux</span>
            <span>codec</span>
            <span>audio</span>
            <span>video</span>
            <span>subs</span>
            <span>player</span>
          </div>
        </div>
      );
  }
}

export default function FeatureExplorer() {
  const [active, setActive] = useState(0);
  const id = useId();

  function tabId(index: number) {
    return `${id}-tab-${features[index].id}`;
  }

  function panelId(index: number) {
    return `${id}-panel-${features[index].id}`;
  }

  return (
    <div className="feature-explorer">
      <div
        className="feature-tabs"
        role="tablist"
        aria-label="Explore RLC features"
      >
        {features.map((feature, index) => (
          <button
            key={feature.id}
            type="button"
            id={tabId(index)}
            role="tab"
            aria-selected={index === active}
            aria-controls={panelId(index)}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              let next: number;
              switch (event.key) {
                case "ArrowRight":
                case "ArrowDown":
                  next = (index + 1) % features.length;
                  break;
                case "ArrowLeft":
                case "ArrowUp":
                  next = (index + features.length - 1) % features.length;
                  break;
                case "Home":
                  next = 0;
                  break;
                case "End":
                  next = features.length - 1;
                  break;
                default:
                  return;
              }
              event.preventDefault();
              setActive(next);
              document.getElementById(tabId(next))?.focus();
            }}
          >
            <feature.icon size={18} aria-hidden="true" />
            {feature.label}
          </button>
        ))}
      </div>

      {features.map((feature, index) => (
        <div
          key={feature.id}
          id={panelId(index)}
          role="tabpanel"
          aria-labelledby={tabId(index)}
          tabIndex={0}
          className="feature-panel"
          hidden={index !== active}
        >
          <div className="feature-content">
            <div className="feature-copy">
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <ul>
                {feature.details.map((detail) => (
                  <li key={detail}>
                    <Check size={16} aria-hidden="true" />
                    {detail}
                  </li>
                ))}
              </ul>
              {feature.id === "playback" && (
                <div className="feature-shortcuts">
                  <Keyboard size={17} aria-hidden="true" />
                  <span>
                    <kbd>Space</kbd> Pause
                  </span>
                  <span>
                    <kbd>F</kbd> Fullscreen
                  </span>
                </div>
              )}
              <a className="text-link" href={`/docs/${feature.guide.slug}`}>
                {feature.guide.label}
              </a>
            </div>
            <figure className={`feature-visual ${feature.id}`}>
              <FeatureVisual feature={feature} />
              <figcaption className="visual-caption">
                {feature.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      ))}
    </div>
  );
}
