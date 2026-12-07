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
    ko: "재생냉각 연소기를 설계하면서 RPA의 가격이 부담스러웠고 일부 기능에도 한계를 느꼈습니다. 성능과 열전달을 한곳에서 해석하고 필요한 기능을 쉽게 추가할 수 있도록 LGJ Propulsion Analysis(LPA)를 만들었습니다.",
  },
  {
    name: "HyForge",
    platform: "Windows · x64",
    en: "I started HyForge as a personal research project because I could find few publicly available hybrid rocket motor simulators. I’ve shared the code on GitHub and am refining the interface to make it easy to use in future projects.",
    ko: "하이브리드 로켓 모터용 공개 시뮬레이터가 드물어 개인 연구로 HyForge를 만들고 코드를 공개했습니다. 처음 써도 조작법을 쉽게 익힐 수 있도록 화면을 구성했고, 실제 모터 개발에 활용하기 위해 계속 개선하고 있습니다.",
  },
  {
    name: "Solforge",
    platform: "Windows · C++",
    beta: true,
    private: true,
    en: "The solid motor simulators I tried made it difficult to describe different grain shapes. I built Solforge to make entering and previewing common geometries quick and intuitive. I’d like to release it as open source in the future.",
    ko: "기존 고체 로켓 모터 시뮬레이터에서는 다양한 그레인 형상을 표현하기 어려웠습니다. 자주 쓰는 형상을 빠르게 입력하고 바로 확인할 수 있도록 Solforge를 만들었습니다. 앞으로는 오픈소스로 공개하고 싶습니다.",
  },
  {
    name: "CalForge",
    platform: "Python 3.11",
    private: true,
    en: "I built CalForge to complement Solforge when curved surfaces and more complex shapes proved difficult to describe. Solforge is for quick previews, while CalForge lets me review the original 3D CAD model in detail.",
    ko: "곡면이 복잡한 그레인은 Solforge만으로 표현하기 어려워 CAD 모델을 직접 불러올 수 있는 CalForge를 만들었습니다. Solforge가 형상을 빠르게 입력하고 확인하는 데 초점을 둔다면, CalForge는 3D 모델을 세밀하게 검토하는 데 쓰입니다.",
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
            ? "누구나 쉽게 쓸 수 있는 오픈소스 도구를 만드는 것이 목표입니다. 앞으로는 실제 시험 데이터와 해석 결과를 비교해 시뮬레이션의 정확도를 높이고 싶습니다."
            : "My goal is to build open-source tools that are easy to use. I plan to compare simulation results with test data to improve their accuracy."}
        </p>
        <Link to="/contact">
          {ko ? "함께 개발하거나 시험해 보고 싶으시다면 언제든 연락해 주세요." : "Get in touch if you’d like to collaborate on development or testing."}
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
            ? "프로젝트 목록과 엔진 정의 작업 영역이 보이는 LPA 화면"
            : "LPA desktop interface with project navigation and the Engine Definition workspace"}
          sizes="(max-width: 1040px) 90vw, 940px"
        />
      </figure>
    </section>
  );
}
