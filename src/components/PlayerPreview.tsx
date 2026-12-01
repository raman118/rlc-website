import { useRef, useState } from "react";
import { Maximize, X, Play, Pause } from "lucide-react";
export default function PlayerPreview() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [animate, setAnimate] = useState(true);
  return (
    <figure className={`player-showcase ${animate ? "preview-moving" : ""}`}>
      <div className="player-window">
        <div className="window-chrome">
          <div className="window-dots">
            <i />
            <i />
            <i />
          </div>
          <span>
            <img src="/assets/rlc-icon.svg" width="15" height="15" alt="" />
            RLC · Original media, open possibilities
          </span>
          <button
            className="icon-button"
            aria-label="Expand actual RLC interface screenshot"
            onClick={() => dialog.current?.showModal()}
          >
            <Maximize size={15} />
          </button>
        </div>
        <div className="player-screen">
          <img
            src="/assets/rlc-interface.webp"
            width="960"
            height="540"
            alt="Actual RLC Linux interface playing original amber desert artwork, with its file path input, seek bar, playback, volume, and track controls."
            fetchPriority="high"
          />
          <div className="screen-reflection" />
        </div>
      </div>
      <figcaption>
        <span>
          <span className="caption-mark" />
          Actual RLC interface · Linux{" "}
          <span className="caption-divider">/</span> Original demo artwork
        </span>
        <button
          onClick={() => setAnimate(!animate)}
          aria-label={
            animate
              ? "Pause preview ambient animation"
              : "Resume preview ambient animation"
          }
        >
          {animate ? <Pause size={13} /> : <Play size={13} />}
          <span>{animate ? "Pause ambience" : "Resume ambience"}</span>
        </button>
      </figcaption>
      <dialog
        ref={dialog}
        className="preview-dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className="dialog-close icon-button"
          aria-label="Close screenshot"
          onClick={() => dialog.current?.close()}
        >
          <X size={24} />
        </button>
        <img
          src="/assets/rlc-interface.webp"
          width="960"
          height="540"
          alt="Full-size, unmodified RLC Linux application interface playing original desert artwork."
        />
        <p>
          Captured from the actual Rust application. Media artwork created for
          this website.
        </p>
      </dialog>
    </figure>
  );
}
