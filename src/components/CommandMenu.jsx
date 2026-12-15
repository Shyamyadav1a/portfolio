import { useEffect, useMemo, useRef, useState } from "react";
import {
  TbSearch, TbArrowRight, TbBrandGithub, TbBrandLinkedin, TbFileText, TbMail, TbCopy, TbSparkles, TbCommand,
} from "react-icons/tb";
import { links, projects, ventures } from "../data/content";

const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
const open = (url) => () => window.open(url, "_blank", "noopener");

function buildItems() {
  return [
    ...[
      ["top", "Home"], ["ventures", "Ventures"], ["about", "About"], ["experience", "Experience"],
      ["work", "Work"], ["skills", "Skills"], ["now", "Now"], ["contact", "Contact"],
    ].map(([id, label]) => ({ group: "Go to", label, icon: TbArrowRight, run: go(id) })),
    ...ventures.map((v) => ({
      group: "Ventures", label: v.name, hint: v.category, icon: TbArrowRight,
      run: () => { window.location.hash = `venture-${v.id}`; },
    })),
    ...projects.map((p) => ({ group: "Projects", label: p.title, hint: p.category, icon: TbBrandGithub, run: open(p.link) })),
    { group: "Actions", label: "Ask my AI assistant", icon: TbSparkles, run: () => window.dispatchEvent(new Event("ask-shyam:open")) },
    { group: "Actions", label: "Email Shyam", hint: links.email, icon: TbMail, run: () => { window.location.href = `mailto:${links.email}`; } },
    { group: "Actions", label: "Copy email address", icon: TbCopy, run: () => navigator.clipboard?.writeText(links.email) },
    { group: "Links", label: "Résumé", icon: TbFileText, run: open(links.resume) },
    { group: "Links", label: "GitHub", icon: TbBrandGithub, run: open(links.github) },
    { group: "Links", label: "LinkedIn", icon: TbBrandLinkedin, run: open(links.linkedin) },
  ];
}

export default function CommandMenu() {
  const [isOpen, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const items = useMemo(() => buildItems(), []);

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? items.filter((i) => `${i.label} ${i.hint ?? ""} ${i.group}`.toLowerCase().includes(t)) : items;
  }, [q, items]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("command-menu:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("command-menu:open", onOpen);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 0);
    document.body.classList.add("menu-open");
    return () => {
      clearTimeout(t);
      document.body.classList.remove("menu-open");
    };
  }, [isOpen]);

  const close = () => {
    setOpen(false);
    setQ("");
    setActive(0);
  };

  const run = (item) => {
    close();
    setTimeout(item.run, 60);
  };

  if (!isOpen) return null;

  return (
    <div className="cmdk-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="cmdk" role="dialog" aria-modal="true" aria-label="Quick menu">
        <div className="cmdk-search">
          <TbSearch aria-hidden="true" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => { setQ(e.target.value); setActive(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, shown.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
              if (e.key === "Enter" && shown[active]) run(shown[active]);
              if (e.key === "Escape") close();
            }}
            placeholder="Search sections, projects and links…"
            aria-label="Search"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={shown[active] ? `cmdk-${active}` : undefined}
          />
          <kbd>Esc</kbd>
        </div>
        <ul id="cmdk-list" className="cmdk-list" role="listbox">
          {shown.length === 0 && <li className="cmdk-empty">No results. Try "Yieldport" or "email".</li>}
          {shown.map((item, i) => {
            const head = i === 0 || shown[i - 1].group !== item.group ? item.group : null;
            const Glyph = item.icon;
            return (
              <li key={`${item.group}-${item.label}`} role="presentation">
                {head && <p className="cmdk-group">{head}</p>}
                <button
                  type="button"
                  id={`cmdk-${i}`}
                  role="option"
                  aria-selected={i === active}
                  className="cmdk-item"
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(item)}
                >
                  <Glyph aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.hint && <small>{item.hint}</small>}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="cmdk-foot"><TbCommand aria-hidden="true" /> K to open anywhere. Use ↑ ↓ and Enter.</p>
      </div>
    </div>
  );
}
