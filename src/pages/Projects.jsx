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
  all: "My work on propulsion systems and sounding rockets, from concept designs to flight records.",
  propulsion:
    "Liquid engines, solid motors and ignitors at different stages of development and testing.",
  liquid: "Engine and combustor projects, including development models and ground tests.",
  solid: "Solid motor projects, from early concepts to hardware flown on sounding rockets.",
  ignitor: "Development and test records for ignitors across a range of applications.",
  flight:
    "AJOURO sounding rockets flown at NURA. Explore team roles, flight footage and recovery records.",
};

const introductionsKo = {
  all: "추진 시스템과 사운딩 로켓 프로젝트의 초기 구상부터 비행 기록까지 모았습니다.",
  propulsion: "개발과 시험을 진행한 액체 엔진, 고체 모터, 점화기를 소개합니다.",
  liquid: "액체 엔진과 연소기의 개발 모델과 지상 시험 기록을 확인할 수 있습니다.",
  solid: "초기 설계부터 사운딩 로켓에 탑재한 모터까지, 고체 모터 개발 과정을 담았습니다.",
  ignitor: "다양한 용도의 점화기 개발 과정과 시험 기록을 소개합니다.",
  flight: "아주로가 NURA 대회에서 발사한 사운딩 로켓과 담당 업무, 비행 영상, 회수 기록을 소개합니다.",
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
          <option value="oldest">{ko ? "오래된순" : "Oldest first"}</option>
        </select>
      </div>
      <Collection items={items} search={filterSearch(group, index, oldest)} />
    </section>
  );
}
