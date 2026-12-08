import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";
import { projectsById } from "../../content/projects";
import { localizeProject } from "../../content/projectsKo";
import { archive, groups, groupsKo } from "../../lib/projectCategories";
import { useKorean } from "../../lib/locale";
import Picture from "../projects/ProjectPicture";
import "./Hero.css";

const showcase = ["vulcan_200", "pallas_mini", "pallas_l1000e"]
  .map((id) => projectsById[id])
  .filter(Boolean);

export default function Hero() {
  const ko = useKorean();
  const [index, setIndex] = useState(0);
  const [showCvNotice, setShowCvNotice] = useState(false);
  const item = ko ? localizeProject(showcase[index]) : showcase[index];
  const step = (delta) => setIndex((i) => (i + delta + showcase.length) % showcase.length);
  return (
    <section className="wrap intro">
      <div className="copy">
        <p className="kicker">
          {ko ? "이기주" : "Lee Giju"} <span>/</span> {ko ? "포트폴리오" : "Portfolio"}
        </p>
        <h1>
          {ko ? "로켓 추진" : <>Rocket<br />Propulsion</>}<span>.</span>
        </h1>
        <p className="lead">
          {ko ? "액체로켓 연소기와 고체 로켓 모터," : "My work on liquid rocket combustors,"}
          <br />{ko ? "사운딩 로켓의 설계·제작·시험 기록입니다." : "solid motors and sounding rockets."}
        </p>
        <div className="hero-actions">
          <Link className="primary" to={archive("all")}>
            {ko ? "프로젝트 둘러보기" : "Explore projects"} <FiArrowRight />
          </Link>
          <button
            type="button"
            className="cv-button"
            aria-controls="cv-notice"
            aria-expanded={showCvNotice}
            onClick={() => setShowCvNotice((visible) => !visible)}
          >
            {ko ? "CV 다운로드" : "Download CV"} <FiDownload aria-hidden="true" />
          </button>
          <p id="cv-notice" role="status">
            {showCvNotice && (ko ? "CV는 현재 준비 중입니다." : "My CV will be available soon.")}
          </p>
        </div>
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
