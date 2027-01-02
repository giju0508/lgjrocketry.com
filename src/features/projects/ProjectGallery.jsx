import { useEffect, useId, useRef, useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiExternalLink,
  FiMaximize2,
  FiMinimize2,
  FiX,
  FiZoomIn,
} from "react-icons/fi";
import ProgressiveImage from "../../components/ui/ProgressiveImage";
import { getImageSources } from "../../lib/imageSources";
import { useKorean } from "../../lib/locale";

import "./ProjectGallery.css";

const lightButtonClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 text-xl text-gray-800 hover:border-orange-500";

const ProjectGallery = ({ title, images, captions = [], imageAlts = [], plots = [] }) => {
  const ko = useKorean();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const dialogRef = useRef(null);
  const pan = useRef(null);
  const imageViewportRef = useRef(null);
  const thumbnailsRef = useRef(null);
  const dialogTitleId = useId();
  const dialogCaptionId = useId();

  useEffect(() => {
    const strip = thumbnailsRef.current;
    const selected = strip?.children[currentIndex];
    if (!selected) return;
    const frame = strip.getBoundingClientRect();
    const item = selected.getBoundingClientRect();
    if (item.left < frame.left + 4) strip.scrollLeft += item.left - frame.left - 4;
    else if (item.right > frame.right - 4) strip.scrollLeft += item.right - frame.right + 4;
  }, [currentIndex]);

  useEffect(() => {
    if (!isExpanded) return;

    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [isExpanded]);

  useEffect(() => {
    const viewport = imageViewportRef.current;
    if (!viewport) return;
    viewport.scrollTop = isZoomed ? (viewport.scrollHeight - viewport.clientHeight) / 2 : 0;
    viewport.scrollLeft = isZoomed ? (viewport.scrollWidth - viewport.clientWidth) / 2 : 0;
  }, [currentIndex, isExpanded, isZoomed]);

  if (images.length === 0) return null;

  const currentImage = getImageSources(images[currentIndex]);
  const customCaption = captions[currentIndex]?.trim();
  const figureNumber = `${ko ? "그림" : "Fig"} ${currentIndex + 1}`;
  const figureCaption = customCaption ? `${figureNumber}. ${customCaption}` : figureNumber;
  const imageAlt = imageAlts[currentIndex] || (customCaption
    ? `${title}: ${customCaption}`
    : `${title} ${ko ? "이미지" : "image"} ${currentIndex + 1}`);
  const zoomLabel = isZoomed ? (ko ? "원래 크기로" : "Reset zoom") : (ko ? "확대" : "Zoom in");
  const originalLabel = ko ? "원본 열기" : "Open original";
  const zoomedDescription = ko
    ? "스크롤하면 확대된 이미지의 다른 부분을 볼 수 있습니다."
    : "Scroll to view the enlarged image.";

  const nextImage = () => {
    setIsZoomed(false);
    setCurrentIndex((previous) => (previous + 1) % images.length);
  };

  const previousImage = () => {
    setIsZoomed(false);
    setCurrentIndex((previous) => (previous - 1 + images.length) % images.length);
  };

  const startPan = (event) => {
    if (!isZoomed || event.button !== 0 || event.pointerType !== "mouse") return;
    const viewport = event.currentTarget;
    // Keep native scrollbar interaction and touch scrolling.
    if (
      event.clientX >= viewport.getBoundingClientRect().left + viewport.clientWidth ||
      event.clientY >= viewport.getBoundingClientRect().top + viewport.clientHeight
    )
      return;
    event.preventDefault();
    viewport.setPointerCapture(event.pointerId);
    pan.current = { x: event.clientX + viewport.scrollLeft, y: event.clientY + viewport.scrollTop };
  };

  const movePan = (event) => {
    if (!pan.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    event.currentTarget.scrollLeft = pan.current.x - event.clientX;
    event.currentTarget.scrollTop = pan.current.y - event.clientY;
  };

  const handleDialogKeyDown = (event) => {
    if (event.key === "Tab") {
      const controls = event.currentTarget.querySelectorAll("button, a[href]");
      const firstControl = controls[0];
      const lastControl = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === firstControl) {
        event.preventDefault();
        lastControl.focus();
      } else if (!event.shiftKey && document.activeElement === lastControl) {
        event.preventDefault();
        firstControl.focus();
      }
      return;
    }
    if (isZoomed && event.target === imageViewportRef.current) return;
    if (images.length < 2) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousImage();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      nextImage();
    }
  };

  return (
    <section aria-label={`${title} ${ko ? "이미지 갤러리" : "image gallery"}`} className="space-y-3">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden">
          <ProgressiveImage
            src={images[currentIndex]}
            alt={imageAlt}
            className="relative h-full w-full"
            imageClassName="object-contain"
            sizes="(min-width: 900px) 48vw, 90vw"
            loading="eager"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t border-gray-200 px-4 py-3 sm:px-5">
          <p
            aria-live="polite"
            aria-atomic="true"
            className="min-w-0 flex-[1_1_90px] text-sm leading-6 text-gray-700"
          >
            {figureCaption}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              aria-haspopup="dialog"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-orange-800 transition hover:bg-orange-50 hover:text-orange-900 focus-visible:ring-2 focus-visible:ring-orange-300"
            >
              <FiMaximize2 aria-hidden="true" />
              {ko ? "크게 보기" : "Expand image"}
            </button>
            {images.length > 1 ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={previousImage}
                  aria-label={ko ? "이전 이미지" : "Previous image"}
                  className={lightButtonClass}
                >
                  <FiChevronLeft aria-hidden="true" />
                </button>
                <span className="min-w-10 text-center text-sm tabular-nums text-gray-600">
                  {currentIndex + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={nextImage}
                  aria-label={ko ? "다음 이미지" : "Next image"}
                  className={lightButtonClass}
                >
                  <FiChevronRight aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {images.length > 1 ? (
        <div className="thumbnails" ref={thumbnailsRef}>
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={[
                ko ? `이미지 ${index + 1} 보기` : `Show image ${index + 1}`,
                captions[index]?.trim(),
              ].filter(Boolean).join(" · ")}
              aria-pressed={index === currentIndex}
              className={`overflow-hidden rounded-lg border transition focus-visible:ring-2 focus-visible:ring-orange-200 focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                index === currentIndex
                  ? "border-orange-500 ring-1 ring-orange-500/45"
                  : "border-gray-200 opacity-65 hover:border-gray-400 hover:opacity-100"
              }`}
            >
              <ProgressiveImage
                src={image}
                alt=""
                className="aspect-[4/3] h-full w-full"
                imageClassName={
                  /\.svg$|-plot-/i.test(image) ? "object-contain bg-white" : "object-cover"
                }
                maxWidth={320}
                sizes="(min-width: 768px) 160px, (min-width: 640px) calc((100vw - 96px) / 6), calc((100vw - 56px) / 4)"
              />
            </button>
          ))}
        </div>
      ) : null}

      {plots.length > 0 && (
        <div className="plot-links">
          {[...new Set(plots.map(({ test }) => test))].map((test) => (
            <div key={test} role="group" aria-label={test}>
              <span>{test}</span>
              <div>
                {plots
                  .filter((plot) => plot.test === test)
                  .map(({ src, label }) => (
                    <button
                      type="button"
                      key={src}
                      aria-label={`${test} · ${label}`}
                      aria-haspopup="dialog"
                      onClick={() => {
                        setCurrentIndex(images.indexOf(src));
                        setIsExpanded(true);
                      }}
                    >
                      {label}
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        aria-describedby={dialogCaptionId}
        onClose={() => {
          setIsExpanded(false);
          setIsZoomed(false);
        }}
        onKeyDown={handleDialogKeyDown}
        className="gallery-viewer"
      >
        {isExpanded && (
          <>
            <div className="viewer-top">
              <h2 id={dialogTitleId}>{title}</h2>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                aria-label={ko ? "크게 보기 닫기" : "Close expanded image"}
                autoFocus
                className={lightButtonClass}
              >
                <FiX aria-hidden="true" />
              </button>
            </div>
            <div
              ref={imageViewportRef}
              tabIndex={isZoomed ? 0 : -1}
              role="region"
              aria-label={isZoomed ? zoomedDescription : (ko ? "이미지 크게 보기" : "Expanded image")}
              className={isZoomed ? "viewer-stage is-zoomed" : "viewer-stage"}
              onPointerDown={startPan}
              onPointerMove={movePan}
              onLostPointerCapture={() => {
                pan.current = null;
              }}
            >
              <ProgressiveImage
                src={images[currentIndex]}
                alt={imageAlt}
                imageClassName="object-contain"
                maxWidth={2048}
                sizes={isZoomed ? "min(200vw, 2880px)" : "min(100vw, 1440px)"}
                loading="eager"
              />
            </div>
            <div className="viewer-bottom">
              <p id={dialogCaptionId} aria-live="polite" aria-atomic="true">
                {figureCaption}
              </p>
              <div className="viewer-actions">
                <button
                  type="button"
                  onClick={() => setIsZoomed((previous) => !previous)}
                  aria-pressed={isZoomed}
                  aria-label={zoomLabel}
                  title={zoomLabel}
                >
                  {isZoomed ? <FiMinimize2 aria-hidden="true" /> : <FiZoomIn aria-hidden="true" />}
                  <span>{zoomLabel}</span>
                </button>
                <a
                  href={currentImage.original}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={originalLabel}
                  title={originalLabel}
                >
                  <FiExternalLink aria-hidden="true" />
                  <span>{originalLabel}</span>
                </a>
              </div>
              {images.length > 1 && (
                <div className="viewer-paging">
                  <button
                    type="button"
                    onClick={previousImage}
                    aria-label={ko ? "이전 이미지 크게 보기" : "Previous expanded image"}
                    className={lightButtonClass}
                  >
                    <FiChevronLeft aria-hidden="true" />
                  </button>
                  <span>
                    {currentIndex + 1} / {images.length}
                  </span>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label={ko ? "다음 이미지 크게 보기" : "Next expanded image"}
                    className={lightButtonClass}
                  >
                    <FiChevronRight aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
};

export default ProjectGallery;
