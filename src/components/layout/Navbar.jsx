import { useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { archive, groups, propulsion } from "../../lib/projectCategories";
import Brand from "./Brand";

export default function Navbar({ group }) {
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
      <div className="wrap bar">
        <Brand />
        <button
          className="toggle"
          ref={menu}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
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
          <Link
            to="/projects"
            className={group === "all" && location.pathname === "/projects" ? "active" : ""}
          >
            All Projects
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
              Propulsion <FiChevronDown />
            </button>
            <div id="site-propulsion" hidden={!expanded}>
              {["propulsion", ...propulsion].map((key) => (
                <Link key={key} to={archive(key)} aria-current={group === key ? "page" : undefined}>
                  {groups[key]} <FiArrowRight />
                </Link>
              ))}
            </div>
          </div>
          <Link
            aria-current={group === "flight" ? "page" : undefined}
            className={group === "flight" ? "active" : ""}
            to={archive("flight")}
          >
            Flight Vehicles
          </Link>
          <NavLink to="/software">Software</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "contact active" : "contact")}
            to="/contact"
          >
            Contact <FiArrowUpRight />
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
