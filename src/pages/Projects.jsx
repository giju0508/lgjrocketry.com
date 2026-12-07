import useProjectParams from "../lib/useProjectParams";
import { FiGrid, FiList, FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { projects } from "../content/projects";
import {
  archive,
  filterSearch,
  groups,
  matchesGroup,
  selectedGroup,
} from "../lib/projectCategories";
import Grid from "../features/projects/ProjectCollection";

const introductions = {
  all: "My work on propulsion systems and sounding rockets, from concept designs to flight records.",
  propulsion:
    "Liquid engines, solid motors and ignitors at different stages of development and testing.",
  liquid: "Engine and combustor projects, including development models and ground tests.",
  solid: "Solid motor projects, from early concepts to hardware flown on sounding rockets.",
  ignitor: "The ignitor developed and tested for the Helios 0.3 project.",
  flight:
    "AJOURO sounding rockets flown at NURA. Explore team roles, flight footage and recovery records.",
};

function ProjectIndex({ items, search }) {
  return (
    <div className="project-index">
      <div className="index-head" aria-hidden="true">
        <span>Project</span>
        <span>Category</span>
        <span>Status</span>
        <span>Year</span>
      </div>
      {items.map((p) => (
        <Link key={p.id} to={"/projects/" + p.id + search}>
          <strong>{p.title}</strong>
          <span>{groups[p.group]}</span>
          <span>{p.stage}</span>
          <span>{p.year}</span>
          <FiArrowUpRight />
        </Link>
      ))}
    </div>
  );
}

export default function Projects() {
  const params = useProjectParams();
  const index = params.get("view") === "index";
  const group = selectedGroup(params);
  const items = projects
    .filter((p) => matchesGroup(p, group))
    .reverse()
    .sort((a, b) => Number(b.year.slice(-4)) - Number(a.year.slice(-4)));
  const Collection = index ? ProjectIndex : Grid;

  return (
    <section className="wrap page archive">
      <p className="kicker">Project archive</p>
      <h1>
        {groups[group]}
        <span>.</span>
      </h1>
      <div className="archive-tools">
        <p className="lead">{introductions[group]}</p>
        <div className="view-switch" role="group" aria-label="Layout">
          <Link
            aria-label="Grid view"
            aria-current={!index ? "true" : undefined}
            to={archive(group)}
          >
            <FiGrid />
          </Link>
          <Link
            aria-label="List view"
            aria-current={index ? "true" : undefined}
            to={archive(group, true)}
          >
            <FiList />
          </Link>
        </div>
      </div>
      <div className="fields" role="group" aria-label="Project category">
        {Object.keys(groups)
          .filter((key) => projects.some((p) => matchesGroup(p, key)))
          .map((key) => (
            <Link
              key={key}
              aria-current={group === key ? "page" : undefined}
              to={archive(key, index)}
            >
              {groups[key]}
            </Link>
          ))}
      </div>
      <p className="project-count" aria-live="polite">
        {items.length} {items.length === 1 ? "project" : "projects"}
      </p>
      <Collection items={items} search={filterSearch(group, index)} />
    </section>
  );
}
