import { FiArrowRight, FiArrowUpRight, FiGithub, FiLock, FiMail } from "react-icons/fi";
import { Link } from "react-router-dom";
import ProgressiveImage from "../components/ui/ProgressiveImage";
import { useKorean } from "../lib/locale";

const software = [
  {
    name: "LPA",
    platform: "Windows",
    beta: true,
    en: "LGJ Propulsion Analysis is a Windows application I built for preliminary liquid propulsion analysis. It brings project inputs, performance estimates and thermal analysis results into one workspace.",
    ko: "LGJ Propulsion Analysis는 액체 추진 시스템의 초기 해석을 위해 개발한 Windows 앱입니다. 프로젝트 입력값과 예상 성능, 열 해석 결과를 한 화면에서 확인할 수 있습니다.",
  },
  {
    name: "Solforge",
    platform: "Windows · C++",
    beta: true,
    private: true,
    en: "I built Solforge to compare solid motor geometry with simulation results. The geometry preview and results summary stay in view as I switch between charts.",
    ko: "Solforge는 고체 모터의 형상과 시뮬레이션 결과를 나란히 비교할 수 있도록 개발한 Windows 앱입니다. 차트를 전환해도 형상 미리보기와 결과 요약이 그대로 유지됩니다.",
  },
  {
    name: "CalForge",
    platform: "Python 3.11",
    private: true,
    en: "CalForge is a Python desktop application that brings CAD model review and solid motor simulation into one workspace. It uses SI units throughout.",
    ko: "CalForge는 CAD 모델 검토와 고체 모터 시뮬레이션을 한곳에서 진행할 수 있는 Python 기반 데스크톱 앱입니다. 모든 값은 국제단위계(SI)로 표시합니다.",
  },
];

function SoftwareEntry({ app }) {
  const ko = useKorean();
  const url = "https://github.com/giju0508/" + app.name;
  const accessId = app.private ? app.name + "-access" : undefined;
  return (
    <article aria-labelledby={app.name}>
      <h2 id={app.name}>{app.name}</h2>
      <p className="software-meta">
        {app.platform}{app.beta && (ko ? " · 베타" : " · Beta")}
      </p>
      <p className="lead">{ko ? app.ko : app.en}</p>
      <div className="software-access" id={accessId}>
        {app.private && (
          <>
            <FiLock aria-hidden="true" />
            {ko ? "비공개 저장소 · 접근 권한 필요" : "Private repository · Access required"}
          </>
        )}
      </div>
      <div className="software-actions">
        {app.private ? (
          <Link className="primary" to={"/contact?access=" + app.name} aria-describedby={accessId}>
            <FiMail aria-hidden="true" />
            <span className="sr-only">{app.name} </span>
            {ko ? "접근 권한 문의" : "Request access"}
            <FiArrowRight aria-hidden="true" />
          </Link>
        ) : (
          <>
            <a className="primary" href={url} target="_blank" rel="noreferrer">
              <FiGithub aria-hidden="true" />
              <span className="sr-only">{app.name} </span>
              {ko ? "GitHub에서 보기" : "View on GitHub"}
              <FiArrowUpRight aria-hidden="true" />
            </a>
            <a className="software-releases" href={url + "/releases"} target="_blank" rel="noreferrer">
              <span className="sr-only">{app.name} </span>
              {ko ? "배포 버전" : "Releases"} <FiArrowUpRight aria-hidden="true" />
            </a>
          </>
        )}
      </div>
    </article>
  );
}

export default function Software() {
  const ko = useKorean();
  return (
    <section className="wrap page software">
      <p className="kicker">{ko ? "공학 도구" : "Engineering tools"}</p>
      <h1>{ko ? "소프트웨어" : "Software"}<span>.</span></h1>
      <div className="software-tools">
        {software.map((app) => <SoftwareEntry key={app.name} app={app} />)}
      </div>
      <figure>
        <figcaption>LPA · {ko ? "Windows 실행 화면" : "Windows desktop interface"}</figcaption>
        <ProgressiveImage
          src="/images/software/lpa.png"
          alt={ko
            ? "프로젝트 목록과 엔진 정의 작업 영역이 보이는 LPA 화면"
            : "LPA desktop interface with project navigation and the Engine Definition workspace"}
          sizes="(max-width: 1040px) 90vw, 940px"
        />
      </figure>
    </section>
  );
}
