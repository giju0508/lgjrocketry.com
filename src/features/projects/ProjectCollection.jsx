import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { groups, groupsKo } from "../../lib/projectCategories";
import { useKorean } from "../../lib/locale";
import { localizeProject } from "../../content/projectsKo";
import Picture from "./ProjectPicture";

export default function Grid({ items, search = "" }) {
  const ko = useKorean();
  const labels = ko ? groupsKo : groups;
  const entries = ko ? items.map(localizeProject) : items;
  return (
    <div className="tiles">
      {entries.map((project) => (
        <Link key={project.id} to={project.path + search}>
          <div className={"photo " + project.id}>
            <Picture project={project} />
          </div>
          <div className="metadata">
            {labels[project.group]} <span>{project.year}</span>
          </div>
          <h3>
            {project.title} <FiArrowUpRight />
          </h3>
        </Link>
      ))}
    </div>
  );
}
