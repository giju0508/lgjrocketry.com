import { FiArrowRight, FiArrowUpRight, FiGithub, FiLock, FiMail } from "react-icons/fi";
import { Link } from "react-router-dom";
import ProgressiveImage from "../components/ui/ProgressiveImage";
import { useKorean } from "../lib/locale";

const software = [
  {
    name: "LPA",
    releases: true,
    platform: "Windows",
    beta: true,
    en: "While designing a regeneratively cooled combustor, I found RPA expensive and some of its features limiting. I started LGJ Propulsion Analysis (LPA) to bring performance and thermal analysis into one tool that I could use and extend more easily.",
    ko: "재생냉각 연소기를 설계할 때 RPA의 가격이 부담스러웠고 일부 기능에도 한계가 있었습니다. 직접 개발한 LGJ Propulsion Analysis(LPA)에서는 성능 해석과 열해석을 함께 수행하고 필요한 기능을 직접 추가할 수 있습니다.",
  },
  {
    name: "HyForge",
    platform: "Windows · x64",
    en: "I started HyForge as a personal research project because I could find few publicly available hybrid rocket motor simulators. The interface lets me compare results across runs. I’m adapting HyForge for use in motor development.",
    ko: "공개된 하이브리드 로켓 모터 시뮬레이터가 드물어 개인 연구로 HyForge를 시작했습니다. 여러 해석 결과를 쉽게 비교할 수 있도록 화면을 구성했고, 실제 모터 개발에 활용하기 위해 개선 중입니다.",
  },
  {
    name: "Solforge",
    platform: "Windows · C++",
    beta: true,
    private: true,
    en: "The solid motor simulators I tried made it difficult to describe different grain shapes. I built Solforge to make entering and previewing common geometries quick and intuitive. I’m considering an open-source release.",
    ko: "기존 고체 로켓 모터 시뮬레이터는 입력할 수 있는 그레인 형상이 제한적이었습니다. Solforge에서는 여러 형상을 빠르게 입력하고 미리 볼 수 있습니다. 오픈소스 공개도 검토 중입니다.",
  },
  {
    name: "CalForge",
    platform: "Python 3.11",
    private: true,
    en: "CalForge imports 3D CAD models for geometry review and simulation. I use it for detailed design reviews and for curved or complex grain geometries that are difficult to represent in Solforge.",
    ko: "CalForge는 3D CAD 모델을 직접 불러와 그레인 형상을 검토하고 시뮬레이션하는 프로그램입니다. Solforge에서 표현하기 어려운 복잡한 곡면을 다루거나 설계안을 상세히 검토할 때 사용합니다.",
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
            {ko ? "비공개 저장소" : "Private repository"}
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
            {app.releases && (
              <a className="software-releases" href={url + "/releases"} target="_blank" rel="noreferrer">
                <span className="sr-only">{app.name} </span>
                {ko ? "배포 버전" : "Releases"} <FiArrowUpRight aria-hidden="true" />
              </a>
            )}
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
      <div className="software-intro">
        <p>
          {ko
            ? "로켓 추진기관 해석용 소프트웨어를 개발하고 있습니다. LPA와 HyForge의 소스 코드는 GitHub에 공개되어 있습니다. 향후 시험 데이터와 해석 결과를 비교해 모델을 보정할 계획입니다."
            : "I develop software for rocket propulsion analysis. The source code for LPA and HyForge is available on GitHub. I plan to calibrate the models against test data."}
        </p>
        <Link to="/contact">
          {ko ? "소프트웨어 개발이나 시험에 함께하실 분은 연락해 주세요." : "Get in touch if you’d like to collaborate on development or testing."}
          <FiArrowRight aria-hidden="true" />
        </Link>
      </div>
      <div className="software-tools">
        {software.map((app) => <SoftwareEntry key={app.name} app={app} />)}
      </div>
      <figure>
        <figcaption>LPA · {ko ? "Windows 실행 화면" : "Windows desktop interface"}</figcaption>
        <ProgressiveImage
          src="/images/software/lpa.png"
          alt={ko
            ? "LPA의 프로젝트 목록과 엔진 설정 화면"
            : "LPA project list and Engine Definition workspace"}
          sizes="(max-width: 1040px) 90vw, 940px"
        />
      </figure>
    </section>
  );
}
