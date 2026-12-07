import { useEffect, useRef, useState } from "react";
import { FiRotateCcw } from "react-icons/fi";
import { useKorean } from "../../lib/locale";
import "./ProjectModel.css";

function ModelView({ model, alt, instructions }) {
  const ko = useKorean();
  const orbit = model.orbit ?? "25deg 68deg 95%";
  const viewer = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const element = viewer.current;
    let active = true;
    const loaded = () => setStatus("ready");
    const failed = () => setStatus("failed");
    element.addEventListener("load", loaded);
    element.addEventListener("error", failed);
    const start = async () => {
      try {
        await import("@google/model-viewer");
        if (active) element.src = model.src;
      } catch {
        if (active) failed();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      start();
    }, { rootMargin: "300px" });
    observer.observe(element);
    return () => {
      active = false;
      observer.disconnect();
      element.removeEventListener("load", loaded);
      element.removeEventListener("error", failed);
    };
  }, [model.src]);

  const reset = () => {
    viewer.current.cameraOrbit = orbit;
    viewer.current.fieldOfView = "auto";
    viewer.current.jumpCameraToGoal();
  };
  const resetLabel = ko ? "시점 초기화" : "Reset view";
  const statusText = status === "loading"
    ? (ko ? "3D 모델을 불러오는 중…" : "Loading 3D model…")
    : (ko ? "3D 모델을 불러올 수 없습니다." : "3D model unavailable.");
  return (
    <figure>
      <div className="model-stage">
        <model-viewer
          ref={viewer}
          alt={alt}
          camera-controls=""
          disable-pan=""
          camera-orbit={orbit}
          max-camera-orbit={model.orbit ? "auto auto 135%" : undefined}
          interaction-prompt="none"
          touch-action="pan-y"
          shadow-intensity="0.6"
        />
        {status !== "ready" && (model.poster
          ? <img loading="lazy" src={model.poster} alt={alt} />
          : <span className="model-status" role="status">{statusText}</span>)}
      </div>
      <figcaption className="model-tools">
        {model.name && <strong>{model.name}</strong>}
        {instructions && <span role="status">{status === "ready" ? instructions : statusText}</span>}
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
            alt={`${title} · ${model.name ?? heading}`}
            instructions={multiple ? null : instructions}
          />
        ))}
      </div>
    </section>
  );
}
