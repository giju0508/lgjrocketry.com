import useProjectParams from "../lib/useProjectParams";
import { FiGrid, FiList, FiArrowUpRight } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { projects } from "../content/projects";
import { localizeProject } from "../content/projectsKo";
import { useKorean } from "../lib/locale";
import {
  archive,
  filterSearch,
  groups,
  groupsKo,
  matchesGroup,
  selectedGroup,
} from "../lib/projectCategories";
import Grid from "../features/projects/ProjectCollection";

const introductions = {
  all: "Design, test and flight records from my work on propulsion systems and sounding rockets.",
  propulsion:
    "Development and testing of liquid rocket engines, solid rocket motors and ignitors.",
  liquid: "Designs and ground test records for liquid rocket engines and combustors.",
  solid: "Solid rocket motor design, fabrication and static fire records.",
  ignitor: "Development and ground testing of ignitors for different applications.",
  flight:
    "My role in each sounding rocket project, along with flight footage and recovery records.",
};

const introductionsKo = {
  all: "추진기관과 사운딩 로켓의 설계·시험·비행 기록입니다.",
  propulsion: "액체로켓 엔진, 고체 모터, 점화기의 개발 과정과 시험 결과를 정리했습니다.",
  liquid: "액체로켓 엔진과 연소기의 설계 자료와 지상시험 기록입니다.",
  solid: "고체 로켓 모터의 설계·제작 과정과 지상연소시험 기록을 정리했습니다.",
  ignitor: "다양한 용도로 개발한 점화기의 설계·제작 과정과 지상시험 기록입니다.",
  flight: "사운딩 로켓 개발에서 맡은 업무와 비행 영상, 회수 기록을 기체별로 정리했습니다.",
};

function ProjectIndex({ items, search }) {
  const ko = useKorean();
  const labels = ko ? groupsKo : groups;
  const entries = ko ? items.map(localizeProject) : items;
  return (
    <div className="project-index">
      <div className="index-head" aria-hidden="true">
        <span>{ko ? "프로젝트" : "Project"}</span>
        <span>{ko ? "분류" : "Category"}</span>
        <span>{ko ? "상태" : "Status"}</span>
        <span>{ko ? "연도" : "Year"}</span>
      </div>
      {entries.map((p) => (
        <Link key={p.id} to={p.path + search}>
          <strong>{p.title}</strong>
          <span>{labels[p.group]}</span>
          <span>{p.stage}</span>
          <span>{p.year}</span>
          <FiArrowUpRight />
        </Link>
      ))}
    </div>
  );
}

export default function Projects() {
  const ko = useKorean();
  const labels = ko ? groupsKo : groups;
  const params = useProjectParams();
  const navigate = useNavigate();
  const index = params.get("view") === "index";
  const oldest = params.get("sort") === "oldest";
  const group = selectedGroup(params);
  const items = projects
    .filter((p) => matchesGroup(p, group))
    .sort((a, b) => Number(a.year.slice(-4)) - Number(b.year.slice(-4)));
  if (!oldest) items.reverse();
  const Collection = index ? ProjectIndex : Grid;

  return (
    <section className="wrap page archive">
      <p className="kicker">{ko ? "프로젝트 기록" : "Project archive"}</p>
      <h1>
        {labels[group]}
        <span>.</span>
      </h1>
      <div className="archive-tools">
        <p className="lead">{ko ? introductionsKo[group] : introductions[group]}</p>
        <div className="view-switch" role="group" aria-label={ko ? "보기 방식" : "Layout"}>
          <Link
            aria-label={ko ? "격자 보기" : "Grid view"}
            aria-current={!index ? "true" : undefined}
            to={archive(group, false, oldest)}
          >
            <FiGrid />
          </Link>
          <Link
            aria-label={ko ? "목록 보기" : "List view"}
            aria-current={index ? "true" : undefined}
            to={archive(group, true, oldest)}
          >
            <FiList />
          </Link>
        </div>
      </div>
      <div className="fields" role="group" aria-label={ko ? "프로젝트 분류" : "Project category"}>
        {Object.keys(groups)
          .filter((key) => projects.some((p) => matchesGroup(p, key)))
          .map((key) => (
            <Link
              key={key}
              aria-current={group === key ? "page" : undefined}
              to={archive(key, index, oldest)}
            >
              {labels[key]}
            </Link>
          ))}
      </div>
      <div className="archive-results">
        <p aria-live="polite">
          {ko ? `프로젝트 ${items.length}개` : `${items.length} ${items.length === 1 ? "project" : "projects"}`}
        </p>
        <select
          aria-label={ko ? "프로젝트 정렬" : "Sort projects"}
          value={oldest ? "oldest" : "newest"}
          onChange={(event) => navigate(archive(group, index, event.target.value === "oldest"))}
        >
          <option value="newest">{ko ? "최신순" : "Newest first"}</option>
          <option value="oldest">{ko ? "오래된 순" : "Oldest first"}</option>
        </select>
      </div>
      <Collection items={items} search={filterSearch(group, index, oldest)} />
    </section>
  );
}
