import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { projectsById } from "../content/projects";
import Hero from "../features/home/Hero";
import Grid from "../features/projects/ProjectCollection";
import { useKorean } from "../lib/locale";

const featured = ["vulcan_200", "alpm", "ajr3"].map((id) => projectsById[id]).filter(Boolean);

export default function Home() {
  const ko = useKorean();
  return (
    <>
      <Hero />
      <section className="selection">
        <div className="wrap">
          <div className="row">
            <h2>{ko ? "주요 프로젝트" : "Featured Projects"}</h2>
            <Link to="/projects">
              {ko ? "전체 보기" : "View all"} <FiArrowRight />
            </Link>
          </div>
          <Grid items={featured} />
        </div>
      </section>
    </>
  );
}
