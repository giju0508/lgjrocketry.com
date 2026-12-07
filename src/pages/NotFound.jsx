import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useKorean } from "../lib/locale";
import "./NotFound.css";

export default function NotFound({ project = false }) {
  const ko = useKorean();
  const title = project
    ? (ko ? "프로젝트를 찾을 수 없습니다" : "Project not found")
    : (ko ? "페이지를 찾을 수 없습니다" : "Page not found");

  return (
    <section className="wrap page not-found">
      <p className="kicker">{ko ? "오류 404" : "Error 404"}</p>
      <h1>{title}<span>.</span></h1>
      <div className="not-found-actions">
        <Link className="primary" to="/projects">
          {ko ? "전체 프로젝트" : "All projects"} <FiArrowRight aria-hidden="true" />
        </Link>
        <Link to="/">{ko ? "홈으로" : "Return home"}</Link>
      </div>
    </section>
  );
}
