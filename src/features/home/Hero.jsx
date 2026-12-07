import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { projectsById } from "../../content/projects";
import { archive, groups } from "../../lib/projectCategories";
import Picture from "../projects/ProjectPicture";

const showcase = ["vulcan_200", "ajr3", "ajr1"].map((id) => projectsById[id]).filter(Boolean);

export default function Hero() {
  const [index, setIndex] = useState(0);
  const item = showcase[index];
  const step = (delta) => setIndex((i) => (i + delta + showcase.length) % showcase.length);
  return (
    <section className="wrap intro">
      <div className="copy">
        <p className="kicker">
          Lee Giju <span>/</span> Portfolio
        </p>
        <h1>
          Rocket
          <br />
          Propulsion<span>.</span>
        </h1>
        <p className="lead">
          Liquid engines, solid motors, and flight vehicles.
          <br />A collection of my engineering projects.
        </p>
        <Link className="primary" to={archive("all")}>
          Explore projects <FiArrowRight />
        </Link>
      </div>
      {item && (
        <figure aria-label="Project highlights">
          <Link className={"model " + item.id} to={"/projects/" + item.id} key={item.id}>
            <Picture project={item} hero />
          </Link>
          <figcaption>
            <Link aria-live="polite" to={"/projects/" + item.id}>
              <span className="dot" />
              {item.title}
              <span className="caption-field">{groups[item.group]}</span>
              <FiArrowUpRight />
            </Link>
            <div className="controls">
              <small>
                0{index + 1} <span>/ 0{showcase.length}</span>
              </small>
              <button aria-label="Previous project" onClick={() => step(-1)}>
                <FiArrowLeft />
              </button>
              <button aria-label="Next project" onClick={() => step(1)}>
                <FiArrowRight />
              </button>
            </div>
          </figcaption>
        </figure>
      )}
    </section>
  );
}
