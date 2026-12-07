import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { groups } from "../../lib/projectCategories";
import Picture from "./ProjectPicture";

export default function Grid({ items, search = "" }) {
  return (
    <div className="tiles">
      {items.map((project) => (
        <Link key={project.id} to={"/projects/" + project.id + search}>
          <div className={"photo " + project.id}>
            <Picture project={project} />
          </div>
          <div className="metadata">
            {groups[project.group]} <span>{project.year}</span>
          </div>
          <h3>
            {project.title} <FiArrowUpRight />
          </h3>
        </Link>
      ))}
    </div>
  );
}
