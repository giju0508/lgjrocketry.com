import { useEffect, useRef, useState } from "react";
import { FiBox, FiRotateCcw } from "react-icons/fi";
import modelManifest from "../../content/modelManifest.json";
import { resolveAssetPath } from "../../lib/assets";
import { useKorean } from "../../lib/locale";
import { getImageSources } from "../../lib/imageSources";
import "./ProjectModel.css";

function ModelView({ model, alt, instructions, posterSizes }) {
  const ko = useKorean();
  const orbit = model.orbit ?? "25deg 68deg 95%";
  const viewer = useRef(null);
  const attempt = useRef(0);
  const [status, setStatus] = useState("idle");
  const poster = model.poster && getImageSources(model.poster, 1024);
  const mounted = status === "loading" || status === "ready";

  useEffect(() => {
    if (!mounted) return;
    const element = viewer.current;
    let active = true;
    const loaded = () => setStatus("ready");
    const failed = () => setStatus("failed");
    element.addEventListener("load", loaded);
    element.addEventListener("error", failed);
    const start = async () => {
      try {
        const { ModelViewerElement } = await import("@google/model-viewer");
        if (!active) return;
        const compressed = typeof WebAssembly !== "undefined" && modelManifest.models[model.src];
        // model-viewer caches failures by URL. Refresh both requests on explicit retry.
        const retry = attempt.current ? `?retry=${attempt.current}` : "";
        if (compressed) {
          ModelViewerElement.meshoptDecoderLocation = resolveAssetPath(modelManifest.decoder) + retry;
        }
        element.src = resolveAssetPath(compressed || model.src) + retry;
      } catch {
        if (active) failed();
      }
    };
    start();
    return () => {
      active = false;
      element.removeEventListener("load", loaded);
      element.removeEventListener("error", failed);
    };
  }, [model.src, mounted]);

  const reset = () => {
    viewer.current.cameraOrbit = orbit;
    viewer.current.fieldOfView = "auto";
    viewer.current.jumpCameraToGoal();
  };
  const resetLabel = ko ? "시점 초기화" : "Reset view";
  const openLabel = status === "failed"
    ? (ko ? "다시 시도" : "Retry")
    : (ko ? "3D 보기" : "View in 3D");
  const statusText = status === "loading"
    ? (ko ? "3D 모델을 불러오는 중…" : "Loading 3D model…")
    : (ko ? "3D 모델을 불러올 수 없습니다." : "3D model unavailable.");
  return (
    <figure>
      <div className="model-stage">
        {mounted && <model-viewer
          ref={viewer}
          alt={alt}
          camera-controls=""
          disable-pan=""
          camera-target={model.target}
          camera-orbit={orbit}
          max-camera-orbit={model.orbit ? "auto auto 135%" : undefined}
          interaction-prompt="none"
          touch-action="pan-y"
          shadow-intensity="0.6"
        />}
        {status !== "ready" && poster && (
          <img loading="lazy" decoding="async" src={poster.src} srcSet={poster.srcSet}
            sizes={posterSizes} alt={alt} />
        )}
        {!mounted && (
          <button type="button" className="model-open" aria-label={`${alt} · ${openLabel}`}
            onClick={() => {
              if (status === "failed") attempt.current++;
              setStatus("loading");
            }}>
            <span><FiBox aria-hidden="true" /> {openLabel}</span>
          </button>
        )}
      </div>
      <figcaption className="model-tools">
        {model.name && <strong>{model.name}</strong>}
        <span role="status">
          {status === "ready" ? instructions : status !== "idle" && statusText}
        </span>
        {status === "ready" && (
          <button type="button" aria-label={model.name ? `${model.name} · ${resetLabel}` : resetLabel} onClick={reset}>
            <FiRotateCcw aria-hidden="true" /> {resetLabel}
          </button>
        )}
      </figcaption>
    </figure>
  );
}

export default function ProjectModel({ models, heading, title }) {
  const ko = useKorean();
  const multiple = models.length > 1;
  const instructions = ko
    ? "드래그해 모델을 회전하고 마우스 휠이나 두 손가락으로 확대·축소하세요."
    : "Drag to rotate. Scroll or pinch to zoom.";
  return (
    <section className="project-model" aria-labelledby="model-heading">
      <h2 id="model-heading">{heading}</h2>
      {multiple && <p className="model-instructions">{instructions}</p>}
      <div className={multiple ? "model-grid" : undefined}>
        {models.map((model) => (
          <ModelView
            key={model.src}
            model={model}
            posterSizes={multiple ? "(max-width: 700px) 90vw, 44vw" : "90vw"}
            alt={`${title} · ${model.name ?? heading}`}
            instructions={multiple ? null : instructions}
          />
        ))}
      </div>
    </section>
  );
}
