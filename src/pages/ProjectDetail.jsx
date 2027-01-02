import useProjectParams from "../lib/useProjectParams";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUp, FiArrowUpRight, FiChevronDown, FiLink } from "react-icons/fi";
import { RiNewspaperLine } from "react-icons/ri";
import { SiInstagram, SiYoutube, SiYoutubeshorts } from "react-icons/si";
import { projects, projectsById, projectsBySlug, relatedProjects } from "../content/projects";
import { localizeProject } from "../content/projectsKo";
import { useKorean } from "../lib/locale";
import { archive, groups, groupsKo, selectedGroup } from "../lib/projectCategories";
import GroundTrack from "../features/projects/GroundTrack";
import ProjectGallery from "../features/projects/ProjectGallery";
import ProjectModel from "../features/projects/ProjectModel";
import MarkdownContent from "../components/ui/MarkdownContent";
import NotFound from "./NotFound";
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

function Specifications({ project }) {
  const ko = useKorean();
  const rows = Object.entries(project.specs ?? {});
  if (!rows.length) return null;
  const middle = Math.ceil(rows.length / 2);
  const columns = rows.length >= 9 ? [rows.slice(0, middle), rows.slice(middle)] : [rows];
  return (
    <section className={columns.length > 1 ? "sheet split-sheet" : "sheet"} aria-labelledby="spec-heading" id="specifications">
      <h2 id="spec-heading">{ko ? "주요 제원" : "Specifications"}</h2>
      {columns.map((column) => (
        <table key={column[0][0]} aria-labelledby="spec-heading">
          <tbody>
            {column.map(([label, value]) => (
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
      ))}
    </section>
  );
}

function Footage({ project, heading }) {
  const ko = useKorean();
  return (
    <section className="footage" aria-labelledby="footage-heading">
      <h2 id="footage-heading">{heading}</h2>
      <div className="films">
        {project.videos.map(({ file, youtube, title }) => (
          <figure key={youtube || file}>
            {youtube ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${youtube}`}
                title={`${project.title} · ${title}`}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <video
                aria-label={title}
                poster={`/videos/${file}.jpg`}
                src={`/videos/${file}.mp4`}
                controls
                playsInline
                preload="none"
              />
            )}
            <figcaption>
              {youtube ? (
                <a href={`https://youtu.be/${youtube}`} target="_blank" rel="noreferrer">
                  {title} <FiArrowUpRight aria-hidden="true" />
                </a>
              ) : title}
              {youtube && file && (
                <a href={`/videos/${file}.mp4`}>{ko ? "원본 영상" : "Original video"}</a>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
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
    return <NotFound project />;
  }
  const id = source.id;
  const group = selectedGroup(params);
  const project = ko ? localizeProject(source) : source;
  const motor = projectsById[project.motorId];
  const flightLinks = motor ? [motor] : projects.filter((vehicle) => vehicle.motorId === id);
  const related = relatedProjects(source);
  const titleOf = (entry) => (ko ? localizeProject(entry).title : entry.title);
  const index = params.get("view") === "index";
  const oldest = params.get("sort") === "oldest";
  const hasGroundTrack = id === "ajr3";
  const footageTitle = project.group === "flight" ? (ko ? "비행 영상" : "Flight footage") : (ko ? "시험 영상" : "Test footage");
  const footage = project.videos.length > 0 && <Footage project={project} heading={footageTitle} />;
  const modelTitle = ko ? "3D 모델" : project.models.length > 1 ? "3D models" : "3D model";
  const modelSection = project.models.length > 0 && (
    <ProjectModel models={project.models} heading={modelTitle} title={project.title} />
  );
  const modelLink = modelSection && ["model-heading", modelTitle];
  const sections = [
    ["notes-heading", ko ? "프로젝트 소개" : "Project notes"],
    Object.keys(project.specs ?? {}).length > 0 && ["specifications", ko ? "주요 제원" : "Specifications"],
    hasGroundTrack && ["track-heading", ko ? "비행 궤적" : "Flight path"],
    project.modelsBeforeFootage && modelLink,
    footage && ["footage-heading", footageTitle],
    !project.modelsBeforeFootage && modelLink,
    project.links.length > 0 && ["media-heading", ko ? "관련 자료" : "Media & links"],
  ].filter(Boolean);

  return (
    <article key={id} className="wrap page project">
      <Link className="back" to={archive(group, index, oldest)}>
        <FiArrowLeft />
        {labels[group]}
      </Link>
      <div className="profile">
        <div>
          <p className="kicker">
            <Link to={archive(project.group)}>{labels[project.group]}</Link>
            <span>/</span> {project.year}
          </p>
          <h1>{project.title}</h1>
          <p className="lead" lang={project.subtitle ? "en" : undefined}>{project.subtitle ?? project.summary}</p>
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
          <nav className="section-links" aria-label={ko ? "항목별 바로가기" : "On this page"}>
            {sections.map(([target, label]) => (
              <a key={target} className="jump" href={`#${target}`}>
                {label} <FiChevronDown aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
        <div className="gallery">
          <ProjectGallery
            key={id}
            images={project.images}
            captions={project.captions}
            imageAlts={project.imageAlts}
            plots={project.plots}
            title={project.title}
          />
        </div>
      </div>
      <section className="project-more">
        <div>
          <h2 id="notes-heading">{ko ? "프로젝트 소개" : "Project notes"}</h2>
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
      <Specifications project={project} />
      {hasGroundTrack && <GroundTrack />}
      {project.modelsBeforeFootage && modelSection}
      {footage}
      {!project.modelsBeforeFootage && modelSection}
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
      <a className="jump to-top" href="#main">
        {ko ? "맨 위로" : "Back to top"} <FiArrowUp aria-hidden="true" />
      </a>
    </article>
  );
}
