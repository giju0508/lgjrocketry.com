import { useRef, useState, useSyncExternalStore } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiArrowRight, FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { LuSnowflake } from "react-icons/lu";
import { archive, groups, groupsKo, propulsion } from "../../lib/projectCategories";
import { localizedPath, useKorean } from "../../lib/locale";
import Brand from "./Brand";

const subscribe = () => () => {};

function LanguageSwitch() {
  const ko = useKorean();
  const { pathname, search, hash } = useLocation();
  const suffix = useSyncExternalStore(subscribe, () => search + hash, () => "");
  return (
    <div className="language" role="group" aria-label={ko ? "언어 선택" : "Language"}>
      {[false, true].map((korean) => (
        <a
          key={String(korean)}
          lang={korean ? "ko" : "en"}
          hrefLang={korean ? "ko" : "en"}
          href={localizedPath(pathname, korean) + suffix}
          aria-label={korean ? "한국어" : "English"}
          aria-current={ko === korean ? "true" : undefined}
        >
          {korean ? "KR" : "EN"}
        </a>
      ))}
    </div>
  );
}

function ChristmasSwitch({ christmas }) {
  const ko = useKorean();
  if (!christmas.available) return null;
  const label = ko ? "크리스마스 테마" : "Christmas theme";
  return (
    <button
      type="button"
      className="christmas-switch"
      role="switch"
      aria-checked={christmas.enabled}
      aria-label={label}
      title={label}
      onClick={christmas.toggle}
    >
      <LuSnowflake aria-hidden="true" />
      <span>{ko ? "크리스마스" : "Christmas"}</span>
      <span className="switch-track" aria-hidden="true" />
    </button>
  );
}

export default function Navbar({ group, christmas }) {
  const ko = useKorean();
  const labels = ko ? groupsKo : groups;
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const menu = useRef(null);
  const trigger = useRef(null);
  const onEscape = (e) => {
    if (e.key !== "Escape") return;
    if (expanded) {
      setExpanded(false);
      trigger.current.focus();
    } else if (open) {
      setOpen(false);
      menu.current.focus();
    }
  };
  const close = () => {
    setOpen(false);
    setExpanded(false);
  };
  return (
    <header
      onKeyDown={onEscape}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      {(open || expanded) && <div className="dismiss" onClick={close} />}
      <div className={christmas.available ? "wrap bar december" : "wrap bar"}>
        <Brand />
        <LanguageSwitch />
        <ChristmasSwitch christmas={christmas} />
        <button
          className="toggle"
          ref={menu}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={ko ? (open ? "메뉴 닫기" : "메뉴 열기") : (open ? "Close menu" : "Open menu")}
          onClick={() => (open ? close() : setOpen(true))}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav
          id="site-nav"
          className={open ? "opened" : ""}
          onClick={(e) => {
            if (e.target.closest("a")) close();
          }}
        >
          <NavLink to="/about">{ko ? "소개" : "About"}</NavLink>
          <Link
            to="/projects"
            className={group === "all" && location.pathname === "/projects" ? "active" : ""}
          >
            {labels.all}
          </Link>
          <div
            className="drop"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false);
            }}
          >
            <button
              ref={trigger}
              className={[...propulsion, "propulsion"].includes(group) ? "active" : ""}
              aria-expanded={expanded}
              aria-controls="site-propulsion"
              onClick={() => setExpanded(!expanded)}
            >
              {ko ? "추진" : "Propulsion"} <FiChevronDown />
            </button>
            <div id="site-propulsion" hidden={!expanded}>
              {["propulsion", ...propulsion].map((key) => (
                <Link key={key} to={archive(key)} aria-current={group === key ? "page" : undefined}>
                  {labels[key]} <FiArrowRight />
                </Link>
              ))}
            </div>
          </div>
          <Link
            aria-current={group === "flight" ? "page" : undefined}
            className={group === "flight" ? "active" : ""}
            to={archive("flight")}
          >
            {labels.flight}
          </Link>
          <NavLink to="/software">{ko ? "소프트웨어" : "Software"}</NavLink>
          <LanguageSwitch />
          <ChristmasSwitch christmas={christmas} />
          <NavLink
            className={({ isActive }) => (isActive ? "contact active" : "contact")}
            to="/contact"
          >
            {ko ? "연락처" : "Contact"} <FiArrowRight />
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
