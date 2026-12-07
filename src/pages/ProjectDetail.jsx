import useProjectParams from "../lib/useProjectParams";
import { Link, Navigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight, FiChevronDown, FiPrinter } from "react-icons/fi";
import { projects, projectsById, relatedProjects } from "../content/projects";
import { archive, groups, selectedGroup } from "../lib/projectCategories";
import GroundTrack from "../features/projects/GroundTrack";
import ProjectGallery from "../features/projects/ProjectGallery";
import MarkdownContent from "../components/ui/MarkdownContent";
import "./ProjectDetail.css";

function Specifications({ project, record }) {
  const rows = Object.entries(record?.rows ?? project.specs ?? {});
  const heading = record ? "record-heading" : "spec-heading";
  if (!rows.length) return null;
  return (
    <section
      className={record ? "sheet test-record" : "sheet"}
      aria-labelledby={heading}
      id={record ? "test-record" : "specifications"}
    >
      <div>
        <h2 id={heading}>{record?.title || "Specifications"}</h2>
        <p>{record?.note || project.specNote}</p>
        {!record && (
          <button className="print-sheet" onClick={() => window.print()}>
            <FiPrinter aria-hidden="true" /> Print spec sheet
          </button>
        )}
      </div>
      <table aria-labelledby={heading}>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>
                {value ?? (
                  <span className="redacted">
                    <span aria-hidden="true">000.00 m</span>
                    <span className="sr-only">Withheld</span>
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const params = useProjectParams();
  if (id.toLowerCase() === "alpm_v2" || id === "ALPM") {
    return <Navigate replace to={{ pathname: "/projects/alpm", search: params.toString() }} />;
  }
  const group = selectedGroup(params);
  const project = Object.hasOwn(projectsById, id) && projectsById[id];
  const motor = projectsById[project?.motorId];
  const flightLinks = motor ? [motor] : projects.filter((vehicle) => vehicle.motorId === id);
  const related = project ? relatedProjects(project) : [];
  const index = params.get("view") === "index";

  return (
    <article key={id} className="wrap page project">
      <Link className="back" to={archive(group, index)}>
        <FiArrowLeft />
        {groups[group]}
      </Link>
      {project ? (
        <>
          <div className="profile">
            <div>
              <p className="kicker">
                <Link to={archive(project.group)}>{groups[project.group]}</Link>
                <span>/</span> {project.year}
              </p>
              <h1>{project.title}</h1>
              <p className="lead">{project.summary || project.category}</p>
              <dl className="profile-facts">
                <div>
                  <dt>Status</dt>
                  <dd>
                    <span className="dot" />
                    {project.stage}
                  </dd>
                </div>
                <div>
                  <dt>My role</dt>
                  <dd>{project.role}</dd>
                </div>
                {project.team && (
                  <div>
                    <dt>Team</dt>
                    <dd>{project.team}</dd>
                  </div>
                )}
                {flightLinks.length > 0 && (
                  <div>
                    <dt>{motor ? "Motor" : "Flown on"}</dt>
                    <dd className="related-projects">
                      {flightLinks.map((entry) => (
                        <Link key={entry.id} to={"/projects/" + entry.id}>
                          {entry.title} <FiArrowUpRight aria-hidden="true" />
                        </Link>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
              {id === "ajr3" && (
                <a className="jump" href="#track-heading">
                  Flight path <FiChevronDown />
                </a>
              )}
              {project.testRecord && (
                <a className="jump" href="#test-record">
                  Static fire 02 <FiChevronDown />
                </a>
              )}
              <a className="jump" href="#specifications">
                Specifications <FiChevronDown />
              </a>
            </div>
            <div className="gallery">
              <ProjectGallery
                key={id}
                images={project.images}
                captions={project.captions}
                plots={project.plots}
                title={project.title}
              />
            </div>
          </div>
          {id === "ajr3" && <GroundTrack />}
          {project.testRecord && <Specifications project={project} record={project.testRecord} />}
          {project.videos.length > 0 && (
            <section className="footage" aria-labelledby="footage-heading">
              <h2 id="footage-heading">{id === "ajr3" ? "Flight footage" : "Test footage"}</h2>
              <div className="films">
                {project.videos.map(({ file, title }) => (
                  <figure key={file}>
                    <video
                      aria-label={title}
                      poster={"/videos/" + file + ".jpg"}
                      src={"/videos/" + file + ".mp4"}
                      controls
                      playsInline
                      preload="none"
                    />
                    <figcaption>{title}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
          <Specifications project={project} />
          <section className="project-more">
            <div>
              <h2>Project notes</h2>
              <div className="reading">
                <MarkdownContent content={project.description} />
              </div>
            </div>
            <div>
              {project.links.length > 0 && (
                <>
                  <h2>Media &amp; links</h2>
                  {project.links.map((link) => (
                    <a
                      className="resource"
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.name} <FiArrowUpRight aria-hidden="true" />
                    </a>
                  ))}
                </>
              )}
              {related.length > 0 && (
                <nav className="related-links" aria-labelledby="related-heading">
                  <h2 id="related-heading">Related Projects</h2>
                  {related.map((entry) => (
                    <Link key={entry.id} to={"/projects/" + entry.id}>
                      <span>{entry.title}</span>
                      <small>{entry.year}</small>
                      <FiArrowUpRight aria-hidden="true" />
                    </Link>
                  ))}
                </nav>
              )}
            </div>
          </section>
        </>
      ) : (
        <h1>Project not found</h1>
      )}
    </article>
  );
}
