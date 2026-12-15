import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../hooks/motion";

// Tool icons that orbit the code editor on a tilted ellipse. Icons on the
// near side pass in front of the editor, larger and sharper; icons on the far
// side pass behind it, smaller, dimmer and slightly out of focus.
// Falls back to the static layout for reduced motion and small screens.
const TURN_MS = 42000; // one full revolution
const TILT = (-8 * Math.PI) / 180;

export default function TechOrbit({ icons }) {
  const list = useRef(null);

  useEffect(() => {
    const ul = list.current;
    if (!ul || prefersReducedMotion()) return;
    const wide = window.matchMedia("(min-width: 901px)");
    const items = [...ul.children];
    let frame = 0;
    let visible = true;
    let paused = false;
    let angle = -Math.PI / 2;
    let last = 0;
    const started = performance.now();

    const place = (now) => {
      const dt = last ? now - last : 0;
      last = now;
      if (!paused) angle += (dt / TURN_MS) * Math.PI * 2;
      const w = ul.clientWidth;
      const h = ul.clientHeight;
      const rx = w * 0.5;
      const ry = h * 0.5;
      // the camera "lands" on the orbit during the first 1.8s
      const intro = Math.min(1, (now - started) / 1800);
      const ease = 1 - Math.pow(1 - intro, 3);
      items.forEach((li, i) => {
        const t = angle + (i / items.length) * Math.PI * 2;
        const ex = Math.cos(t) * rx * (0.6 + 0.4 * ease);
        const ey = Math.sin(t) * ry * (0.6 + 0.4 * ease);
        const x = w / 2 + ex * Math.cos(TILT) - ey * Math.sin(TILT);
        const y = h * 0.5 + ex * Math.sin(TILT) + ey * Math.cos(TILT);
        const depth = (Math.sin(t) + 1) / 2; // 0 far, 1 near
        const s = 0.62 + 0.48 * depth;
        li.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${s})`;
        li.style.opacity = String((0.3 + 0.7 * Math.pow(depth, 0.6)) * ease);
        li.style.filter = depth < 0.35 ? `blur(${((0.35 - depth) * 5).toFixed(2)}px)` : "none";
        li.style.zIndex = depth > 0.5 ? "3" : "0";
      });
      frame = visible ? requestAnimationFrame(place) : 0;
    };

    const start = () => {
      if (!frame && visible && wide.matches) {
        ul.classList.add("is-orbiting");
        last = 0;
        frame = requestAnimationFrame(place);
      }
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const reset = () => {
      ul.classList.remove("is-orbiting");
      items.forEach((li) => {
        li.style.transform = li.style.opacity = li.style.filter = li.style.zIndex = "";
      });
    };
    const onMedia = () => {
      if (wide.matches) start();
      else {
        stop();
        reset();
      }
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(ul);
    const onOver = (e) => (paused = !!e.target.closest?.(".tech"));
    ul.addEventListener("pointerover", onOver);
    ul.addEventListener("pointerleave", () => (paused = false));
    wide.addEventListener("change", onMedia);
    start();

    return () => {
      stop();
      io.disconnect();
      wide.removeEventListener("change", onMedia);
      ul.removeEventListener("pointerover", onOver);
    };
  }, []);

  return (
    <ul className="tech-orbit" ref={list} aria-label="Tools I use">
      {icons.map((item, i) => {
        const Glyph = item.Icon;
        return (
          <li
            key={item.name}
            className="tech"
            style={{ left: `${item.x}%`, top: `${item.y}%`, "--z": item.z, "--i": i, color: item.color }}
            title={item.name}
          >
            <Glyph aria-hidden="true" />
            <span className="sr-only">{item.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
