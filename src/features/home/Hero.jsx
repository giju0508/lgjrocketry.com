import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { projectsById } from "../../content/projects";
import { localizeProject } from "../../content/projectsKo";
import { archive, groups, groupsKo } from "../../lib/projectCategories";
import { useKorean } from "../../lib/locale";
import Picture from "../projects/ProjectPicture";

const showcase = ["vulcan_200", "pallas_mini", "pallas_l1000e"]
  .map((id) => projectsById[id])
  .filter(Boolean);

export default function Hero() {
  const ko = useKorean();
  const [index, setIndex] = useState(0);
  const item = ko ? localizeProject(showcase[index]) : showcase[index];
  const step = (delta) => setIndex((i) => (i + delta + showcase.length) % showcase.length);
  return (
    <section className="wrap intro">
      <div className="copy">
        <p className="kicker">
          Lee Giju <span>/</span> {ko ? "포트폴리오" : "Portfolio"}
        </p>
        <h1>
          {ko ? "로켓 추진" : <>Rocket<br />Propulsion</>}<span>.</span>
        </h1>
        <p className="lead">
          {ko ? "액체 추진부터 고체 모터와 비행체까지," : "Liquid propulsion, solid motors, and flight vehicles."}
          <br />{ko ? "직접 참여한 프로젝트를 소개합니다." : "A collection of my engineering projects."}
        </p>
        <Link className="primary" to={archive("all")}>
          {ko ? "프로젝트 둘러보기" : "Explore projects"} <FiArrowRight />
        </Link>
      </div>
      {item && (
        <figure aria-label={ko ? "대표 프로젝트" : "Project highlights"}>
          <Link className={"model " + item.id} to={item.path} key={item.id}>
            <Picture project={item} hero />
          </Link>
          <figcaption>
            <Link aria-live="polite" to={item.path}>
              <span className="caption-title">
                <span className="dot" />
                {item.title}
                <span className="caption-field">{(ko ? groupsKo : groups)[item.group]}</span>
                <FiArrowUpRight aria-hidden="true" />
              </span>
              <span className="caption-status">{item.year} · {item.stage}</span>
            </Link>
            <div className="controls">
              <small>
                0{index + 1} <span>/ 0{showcase.length}</span>
              </small>
              <button aria-label={ko ? "이전 프로젝트" : "Previous project"} onClick={() => step(-1)}>
                <FiArrowLeft />
              </button>
              <button aria-label={ko ? "다음 프로젝트" : "Next project"} onClick={() => step(1)}>
                <FiArrowRight />
              </button>
            </div>
          </figcaption>
        </figure>
      )}
    </section>
  );
}
