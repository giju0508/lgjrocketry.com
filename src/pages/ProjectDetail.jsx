import useProjectParams from "../lib/useProjectParams";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight, FiChevronDown, FiLink, FiPrinter } from "react-icons/fi";
import { RiNewspaperLine } from "react-icons/ri";
import { SiInstagram, SiYoutube, SiYoutubeshorts } from "react-icons/si";
import { projects, projectsById, projectsBySlug, relatedProjects } from "../content/projects";
import { localizeProject } from "../content/projectsKo";
import { useKorean } from "../lib/locale";
import { archive, groups, groupsKo, selectedGroup } from "../lib/projectCategories";
import GroundTrack from "../features/projects/GroundTrack";
import ProjectGallery from "../features/projects/ProjectGallery";
import MarkdownContent from "../components/ui/MarkdownContent";
import "./ProjectDetail.css";

function mediaPlatform(url, ko) {
  const { hostname, pathname } = new URL(url);
  const host = hostname.replace(/^www\./, "");
  if (host === "youtu.be" || host === "youtube.com") {
    return pathname.startsWith("/shorts/")
      ? { Icon: SiYoutubeshorts, name: "YouTube Shorts" }
      : { Icon: SiYoutube, name: "YouTube" };
  }
  if (host === "instagram.com") return { Icon: SiInstagram, name: "Instagram" };
  if (host === "ajou.ac.kr") return { Icon: RiNewspaperLine, name: ko ? "아주대학교" : "Ajou University" };
  return { Icon: FiLink, name: host };
}

function MediaLink({ link }) {
  const ko = useKorean();
  const { Icon, name } = mediaPlatform(link.url, ko);
  return (
    <a className="resource" href={link.url} target="_blank" rel="noreferrer" title={name}>
      <Icon className="platform-icon" aria-hidden="true" />
      {link.name}
      <span className="sr-only"> ({name})</span>
      <FiArrowUpRight aria-hidden="true" />
    </a>
  );
}

function Contributors({ people }) {
  const ko = useKorean();
  if (!people?.length) return null;

  return (
    <section className="contributors" aria-labelledby="contributors-heading">
      <h2 id="contributors-heading">{ko ? "참여자" : "Contributors"}</h2>
      <ul>
        {people.map(({ name, handle, role }) => (
          <li key={handle}>
            <div>
              <strong lang="ko">{name}</strong>
              <p>{ko ? role.ko : role.en}</p>
            </div>
            <a href={`https://www.instagram.com/${handle}/`} target="_blank" rel="noreferrer">
              <SiInstagram aria-hidden="true" />
              <span>
                @{handle}
                <span className="sr-only"> (Instagram)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Specifications({ project, record }) {
  const ko = useKorean();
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
        <h2 id={heading}>{record?.title || (ko ? "주요 제원" : "Specifications")}</h2>
        <p>{record?.note || project.specNote}</p>
        {!record && (
          <button className="print-sheet" onClick={() => window.print()}>
            <FiPrinter aria-hidden="true" /> {ko ? "제원표 인쇄" : "Print spec sheet"}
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
                    <span className="sr-only">{ko ? "비공개" : "Withheld"}</span>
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
  const ko = useKorean();
  const labels = ko ? groupsKo : groups;
  const { slug } = useParams();
  const { search, hash } = useLocation();
  const params = useProjectParams();
  const source = projectsBySlug.get(slug);
  if (!source) {
    const legacyId = slug.toLowerCase() === "alpm_v2" || slug === "ALPM" ? "alpm" : slug;
    if (Object.hasOwn(projectsById, legacyId)) {
      return <Navigate replace to={{ pathname: projectsById[legacyId].path, search, hash }} />;
    }
  }
  const id = source?.id;
  const group = selectedGroup(params);
  const project = ko && source ? localizeProject(source) : source;
  const motor = projectsById[project?.motorId];
  const flightLinks = motor ? [motor] : projects.filter((vehicle) => vehicle.motorId === id);
  const related = source ? relatedProjects(source) : [];
  const titleOf = (entry) => (ko ? localizeProject(entry).title : entry.title);
  const footage = ko ? { flight: "비행 영상", test: "시험 영상" } : { flight: "Flight footage", test: "Test footage" };
  const index = params.get("view") === "index";

  return (
    <article key={id} className="wrap page project">
      <Link className="back" to={archive(group, index)}>
        <FiArrowLeft />
        {labels[group]}
      </Link>
      {project ? (
        <>
          <div className="profile">
            <div>
              <p className="kicker">
                <Link to={archive(project.group)}>{labels[project.group]}</Link>
                <span>/</span> {project.year}
              </p>
              <h1>{project.title}</h1>
              <p className="lead">{project.summary || project.category}</p>
              <dl className="profile-facts">
                <div>
                  <dt>{ko ? "상태" : "Status"}</dt>
                  <dd>
                    <span className="dot" />
                    {project.stage}
                  </dd>
                </div>
                <div>
                  <dt>{ko ? "담당 업무" : "My role"}</dt>
                  <dd>{project.role}</dd>
                </div>
                {project.team && (
                  <div>
                    <dt>{ko ? "소속" : "Team"}</dt>
                    <dd>{project.team}</dd>
                  </div>
                )}
                {flightLinks.length > 0 && (
                  <div>
                    <dt>{motor ? (ko ? "탑재 모터" : "Motor") : (ko ? "탑재 기체" : "Flown on")}</dt>
                    <dd className="related-projects">
                      {flightLinks.map((entry) => (
                        <Link key={entry.id} to={entry.path}>
                          {titleOf(entry)} <FiArrowUpRight aria-hidden="true" />
                        </Link>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
              {id === "ajr3" && (
                <a className="jump" href="#track-heading">
                  {ko ? "비행 궤적" : "Flight path"} <FiChevronDown />
                </a>
              )}
              {project.testRecord && (
                <a className="jump" href="#test-record">
                  {project.testRecord.title} <FiChevronDown />
                </a>
              )}
              <a className="jump" href="#specifications">
                {ko ? "주요 제원" : "Specifications"} <FiChevronDown />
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
          {project.links.length > 0 && (
            <section className="project-media" aria-labelledby="media-heading">
              <h2 id="media-heading">{ko ? "관련 자료 및 링크" : "Media & links"}</h2>
              <div>
                {project.links.map((link) => (
                  <MediaLink key={link.url} link={link} />
                ))}
              </div>
            </section>
          )}
          {id === "ajr3" && <GroundTrack />}
          {project.testRecord && <Specifications project={project} record={project.testRecord} />}
          {project.videos.length > 0 && (
            <section className="footage" aria-labelledby="footage-heading">
              <h2 id="footage-heading">{id === "ajr3" ? footage.flight : footage.test}</h2>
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
              <h2>{ko ? "프로젝트 소개" : "Project notes"}</h2>
              <div className="reading">
                <MarkdownContent content={project.description} />
              </div>
              <Contributors people={project.contributors} />
            </div>
            {related.length > 0 && (
              <nav className="related-links" aria-labelledby="related-heading">
                <h2 id="related-heading">{ko ? "관련 프로젝트" : "Related Projects"}</h2>
                {related.map((entry) => (
                  <Link key={entry.id} to={entry.path}>
                    <span>{titleOf(entry)}</span>
                    <small>{entry.year}</small>
                    <FiArrowUpRight aria-hidden="true" />
                  </Link>
                ))}
              </nav>
            )}
          </section>
        </>
      ) : (
        <h1>{ko ? "프로젝트를 찾을 수 없습니다" : "Project not found"}</h1>
      )}
    </article>
  );
}
