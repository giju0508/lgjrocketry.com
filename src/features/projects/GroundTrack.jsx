import { useRef, useState } from "react";
import { FiRotateCcw } from "react-icons/fi";
import segments from "../../content/ajr-3-track.json";
import { useKorean } from "../../lib/locale";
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
  const ko = useKorean();
  const [view, setView] = useState(initial);
  const [sample, setSample] = useState(last);
  const drag = useRef(null);
  const flat = view.tilt === 90;
  const launch = ko ? "발사" : "Launch";
  const end = ko ? "마지막 기록" : "Last sample";
  const topView = ko
    ? "AJR-3의 비행 궤적을 위에서 본 모습입니다. 위쪽이 북쪽입니다."
    : "Top view of AJR-3’s ground track. North is up.";
  const orbitView = ko
    ? "드래그하거나 그래프를 선택한 뒤 방향키를 눌러 궤적을 회전할 수 있습니다. 점선은 비행 궤적을 지면에 투영한 선입니다."
    : "Drag to rotate the flight path, or focus the plot and use the arrow keys. The dashed line shows its projection on the ground.";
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
        <p className="kicker">{ko ? "비행 기록" : "Flight record"}</p>
        <h2 id="track-heading">{ko ? "비행 궤적" : "Flight path"}</h2>
        <p>{flat ? topView : orbitView}</p>
        <p>
          {ko
            ? "궤적이 끊긴 구간은 GPS 신호를 수신하지 못한 구간입니다. 기체를 회수하기 전, 하강 중에 기록이 끝났습니다."
            : "Gaps mark interruptions in GPS reception. Recording ended during descent, before recovery."}
        </p>
        <p className="privacy">
          {ko
            ? "세로축에는 별도의 축척을 적용했습니다. 고도와 절대 좌표는 공개하지 않습니다."
            : "The vertical axis is scaled independently. Altitude and absolute coordinates are withheld."}
        </p>
      </div>
      <figure>
        <div className="track-tools">
          <button aria-pressed={!flat} onClick={() => setView(initial)}>
            3D
          </button>
          <button aria-pressed={flat} onClick={() => setView({ yaw: 0, tilt: 90 })}>
            {ko ? "위에서 보기" : "Top view"}
          </button>
          <button
            className="track-reset"
            onClick={() => {
              setView(initial);
              setSample(last);
            }}
            aria-label={ko ? "비행 궤적 보기 초기화" : "Reset flight view"}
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
              ? (ko ? "AJR-3 지상 궤적, 위쪽이 북쪽" : "AJR-3 ground track, north up")
              : (ko
                ? "AJR-3의 3차원 비행 궤적입니다. 방향키로 회전과 기울기를 조절할 수 있습니다."
                : "AJR-3 3D flight path. Arrow keys rotate and tilt.")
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
          <Marker position={project(points[0])} label={launch} />
          <Marker position={project(points[last])} label={end} />
          <circle cx={x} cy={y} r="16" fill="#ff5b12" opacity=".3" />
          <circle cx={x} cy={y} r="7" fill="#171819" stroke="white" strokeWidth="2" />
        </svg>
        <label>
          <span>{launch}</span>
          <input
            type="range"
            min={0}
            max={last}
            value={sample}
            aria-label={ko ? "기록된 비행 궤적상의 위치" : "Position along recorded flight path"}
            onChange={(e) => setSample(e.target.valueAsNumber)}
          />
          <span>{end}</span>
        </label>
      </figure>
    </section>
  );
}
