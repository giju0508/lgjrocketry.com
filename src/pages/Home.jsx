import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { projectsById } from "../content/projects";
import Hero from "../features/home/Hero";
import Grid from "../features/projects/ProjectCollection";

const featured = ["vulcan_200", "alpm", "asi"].map((id) => projectsById[id]).filter(Boolean);

export default function Home() {
  return (
    <>
      <Hero />
      <section className="selection">
        <div className="wrap">
          <div className="row">
            <h2>Featured Projects</h2>
            <Link to="/projects">
              View all <FiArrowRight />
            </Link>
          </div>
          <Grid items={featured} />
        </div>
      </section>
    </>
  );
}
