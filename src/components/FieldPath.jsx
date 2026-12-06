import { useEffect, useRef, useState } from "react";

// The hero graphic: a field of crop rows seen from above, with a robot
// driving a route that writes "28" across the field in one stroke.
// The path draws itself once on load; "Replay" runs it again.

const ROWS = 7;
const PLANTS_PER_ROW = 12;
const DURATION = 4000; // ms

// The field is 480 x 380. The "2" fills x 60-200, the "8" fills x 270-410,
// and both run from y 50 to 330. The 2's base line carries on into the
// bottom of the 8, so the robot never lifts off.
const PATH =
  // 2: top bowl, curve down to the bottom-left corner, base line
  "M 60 120 A 70 70 0 0 1 200 120 C 200 185 120 245 60 330 H 340 " +
  // 8: up the right side of the lower loop, cross the waist,
  // around the top loop, cross back, and down the left side
  "C 380 330 410 300 410 258 C 410 220 370 200 340 185 " +
  "C 310 170 285 150 285 120 A 55 65 0 0 1 395 120 " +
  "C 395 150 370 170 340 185 C 310 200 270 220 270 258 " +
  "C 270 300 300 330 340 330";

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function FieldPath() {
  const pathRef = useRef(null);
  const robotRef = useRef(null);
  const [run, setRun] = useState(0); // bump to replay

  useEffect(() => {
    const path = pathRef.current;
    const robot = robotRef.current;
    const length = path.getTotalLength();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function place(progress) {
      const distance = progress * length;
      const point = path.getPointAtLength(distance);
      const ahead = path.getPointAtLength(Math.min(distance + 1, length));
      const behind = path.getPointAtLength(Math.max(distance - 1, 0));
      const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
      path.style.strokeDashoffset = String(length - distance);
      robot.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
    }

    path.style.strokeDasharray = String(length);

    if (reduceMotion) {
      place(1);
      return;
    }

    let frame;
    let start;
    function tick(now) {
      if (start === undefined) start = now;
      const t = Math.min((now - start) / DURATION, 1);
      place(easeInOut(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    }
    place(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run]);

  const plants = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < PLANTS_PER_ROW; c++) {
      plants.push(<circle key={`${r}-${c}`} cx={52 + c * 34} cy={40 + r * 50} r="9" />);
    }
  }

  return (
    <figure className="field">
      <svg className="field-svg" viewBox="0 0 480 380" role="img" aria-labelledby="field-caption">
        <g className="field-plants">{plants}</g>
        <path ref={pathRef} className="field-path" d={PATH} />
        <g ref={robotRef} className="field-robot">
          <rect x="-13" y="-9" width="26" height="18" rx="4" />
          <circle cx="8" cy="0" r="3" className="field-robot-eye" />
        </g>
      </svg>
      <figcaption id="field-caption" className="field-caption">
        <span>A field robot tracing wealth through the rows.</span>
        <button type="button" className="text-button" onClick={() => setRun(run + 1)}>
          Replay
        </button>
      </figcaption>
    </figure>
  );
}
