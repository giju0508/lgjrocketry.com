import { useRef, useState } from "react";
import { FiRotateCcw } from "react-icons/fi";
import segments from "../../content/ajr3Track.json";
import "./GroundTrack.css";

// These are display coordinates, with an independently scaled vertical axis.
// Do not join the separate GPS segments or infer time from the sample index.
const points = segments.flat();
const last = points.length - 1;
const initial = { yaw: -19, tilt: 26 };
const grid = Array.from({ length: 9 }, (_, index) => (index - 4) * 50);
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));

function projection({ yaw, tilt }) {
  const a = (yaw * Math.PI) / 180;
  const b = (tilt * Math.PI) / 180;
  const flat = tilt === 90;
  const scale = flat ? 1.28 : Math.min(0.98, 209 / (218 * Math.sin(b) + 116 * Math.cos(b)));
  return ([x, y, z = 0]) => [
    320 + scale * (x * Math.cos(a) - y * Math.sin(a)),
    223 - scale * ((x * Math.sin(a) + y * Math.cos(a)) * Math.sin(b) + (z - 104) * Math.cos(b)),
  ];
}

function Marker({ position: [x, y], label }) {
  const left = x > 320;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="6" fill="#191b20" stroke="white" strokeWidth="2" />
      <text x={left ? -13 : 13} y={y > 404 ? -12 : 6} textAnchor={left ? "end" : "start"}>
        {label}
      </text>
    </g>
  );
}

export default function GroundTrack() {
  const [view, setView] = useState(initial);
  const [sample, setSample] = useState(last);
  const drag = useRef(null);
  const flat = view.tilt === 90;
  const project = projection(view);
  const [x, y] = project(points[sample]);
  const floor = ([east, north]) => project([east, north]);
  const polyline = (list, map) => list.map((p) => map(p).join(",")).join(" ");

  function changeAngle(start, dx, dy) {
    setView({ yaw: start.yaw + dx, tilt: clamp(start.tilt + dy, 8, 70) });
  }
  function rotate(event) {
    const start = drag.current;
    if (!start || start.pointer !== event.pointerId) return;
    changeAngle(start.view, (event.clientX - start.x) * 0.55, (event.clientY - start.y) * 0.35);
  }
  function onKey(event) {
    const delta = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] }[
      event.key
    ];
    if (!delta || flat) return;
    event.preventDefault();
    changeAngle(view, ...delta);
  }

  return (
    <section className="ground-track" aria-labelledby="track-heading">
      <div>
        <p className="kicker">Flight record</p>
        <h2 id="track-heading">Flight path</h2>
        <p>
          {flat
            ? "Top view of AJR-3’s ground track. North is up."
            : "Drag to rotate the flight path, or focus the plot and use the arrow keys. The dashed line shows its projection on the ground."}
        </p>
        <p>
          Gaps mark interruptions in GPS reception. Recording ended during descent, before recovery.
        </p>
        <p className="privacy">
          The vertical axis is scaled independently. Altitude and absolute coordinates are withheld.
        </p>
      </div>
      <figure>
        <div className="track-tools">
          <button aria-pressed={!flat} onClick={() => setView(initial)}>
            3D
          </button>
          <button aria-pressed={flat} onClick={() => setView({ yaw: 0, tilt: 90 })}>
            Top view
          </button>
          <button
            className="track-reset"
            onClick={() => {
              setView(initial);
              setSample(last);
            }}
            aria-label="Reset flight view"
          >
            <FiRotateCcw />
          </button>
        </div>
        <svg
          className={flat ? "flat" : "orbit"}
          viewBox="0 0 640 450"
          role="img"
          tabIndex={flat ? undefined : 0}
          aria-label={
            flat
              ? "AJR-3 ground track, north up"
              : "AJR-3 3D flight path. Arrow keys rotate and tilt."
          }
          onPointerDown={(e) => {
            if (flat || e.button !== 0 || !e.isPrimary) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { pointer: e.pointerId, x: e.clientX, y: e.clientY, view };
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
          onPointerMove={rotate}
          onKeyDown={onKey}
        >
          <g stroke="#d6dce2" strokeWidth="1.1">
            {grid.map((v) => (
              <g key={v}>
                <polyline
                  points={polyline(
                    [
                      [v, -200],
                      [v, 200],
                    ],
                    project,
                  )}
                />
                <polyline
                  points={polyline(
                    [
                      [-200, v],
                      [200, v],
                    ],
                    project,
                  )}
                />
              </g>
            ))}
          </g>
          {!flat &&
            segments.map((line, i) => (
              <polyline
                key={i}
                points={polyline(line, floor)}
                stroke="#89939c"
                strokeWidth="2.5"
                strokeDasharray="5 6"
                fill="none"
              />
            ))}
          {segments.map((line, i) => (
            <polyline
              key={i}
              points={polyline(line, project)}
              fill="none"
              stroke="#ed550e"
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}
          {!flat && (
            <polyline
              points={polyline([points[sample], [...points[sample].slice(0, 2), 0]], project)}
              stroke="#b85218"
              strokeDasharray="4 4"
              strokeWidth="2"
              fill="none"
            />
          )}
          <Marker position={project(points[0])} label="Launch" />
          <Marker position={project(points[last])} label="Last sample" />
          <circle cx={x} cy={y} r="16" fill="#ff5b12" opacity=".3" />
          <circle cx={x} cy={y} r="7" fill="#171819" stroke="white" strokeWidth="2" />
        </svg>
        <label>
          <span>Launch</span>
          <input
            type="range"
            min={0}
            max={last}
            value={sample}
            aria-label="Position along recorded flight path"
            onChange={(e) => setSample(e.target.valueAsNumber)}
          />
          <span>Last sample</span>
        </label>
      </figure>
    </section>
  );
}
