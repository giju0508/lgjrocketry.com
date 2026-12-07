import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import ProgressiveImage from "../components/ui/ProgressiveImage";
import { useKorean } from "../lib/locale";

export default function Software() {
  const ko = useKorean();
  const privateRepo = ko ? "비공개 저장소" : "Private repository";
  return (
    <section className="wrap page software">
      <p className="kicker">{ko ? "공학 도구" : "Engineering tools"}</p>
      <h1>
        {ko ? "소프트웨어" : "Software"}<span>.</span>
      </h1>
      <div className="software-profile">
        <div>
          <h2>LGJ Propulsion Analysis</h2>
          <p className="software-meta">
            LPA <span>/</span> Windows <span>/</span> {ko ? "베타" : "Beta"}
          </p>
          <p className="lead">
            {ko
              ? "액체 로켓 추진 시스템의 초기 해석을 한곳에서 진행할 수 있도록 Windows용 프로그램 LPA를 개발했습니다."
              : "I built LPA to bring preliminary liquid rocket propulsion analysis into one Windows desktop application."}
          </p>
          <p className="lead">
            {ko
              ? "프로젝트 입력값과 예상 성능, 열 해석 결과를 한 화면에서 확인할 수 있습니다."
              : "The workspace organizes project inputs, performance estimates and thermal analysis results in a single view."}
          </p>
          <a
            className="primary"
            href="https://github.com/giju0508/LPA"
            target="_blank"
            rel="noreferrer"
          >
            <FiGithub /> {ko ? "GitHub에서 보기" : "View on GitHub"} <FiArrowUpRight />
          </a>
          <a
            className="software-releases"
            href="https://github.com/giju0508/LPA/releases"
            target="_blank"
            rel="noreferrer"
          >
            {ko ? "배포 버전" : "Releases"} <FiArrowUpRight />
          </a>
        </div>
        <figure>
          <ProgressiveImage
            src="/images/software/lpa.png"
            alt={ko
              ? "프로젝트 목록과 엔진 정의 작업 영역이 보이는 LPA 화면"
              : "LPA desktop interface with project navigation and the Engine Definition workspace"}
            sizes="(max-width: 900px) 90vw, 51vw"
            priority
          />
          <figcaption>LPA · {ko ? "Windows 실행 화면" : "Windows desktop interface"}</figcaption>
        </figure>
      </div>
      <div className="software-tools">
        <article>
          <h2>Solforge</h2>
          <p className="software-meta">
            Windows <span>/</span> C++ <span>/</span> {privateRepo}
          </p>
          <p className="lead">
            {ko
              ? "고체 모터의 형상과 시뮬레이션 결과를 나란히 볼 수 있도록 Solforge를 개발했습니다. 차트를 전환해도 형상 미리보기와 결과 요약은 그대로 표시됩니다."
              : "I built Solforge to view solid motor geometry and simulation results side by side. The preview and summary stay visible as I switch between charts."}
          </p>
        </article>
        <article>
          <h2>CalForge</h2>
          <p className="software-meta">
            {ko ? "데스크톱" : "Desktop"} <span>/</span> Python <span>/</span> {privateRepo}
          </p>
          <p className="lead">
            {ko
              ? "CalForge는 CAD 모델 검토와 고체 모터 시뮬레이션을 한곳에서 할 수 있는 Python 기반 데스크톱 프로그램입니다. 모든 값에는 국제단위계(SI)를 사용합니다."
              : "CalForge brings CAD model review and solid motor simulation together in a Python desktop application. It uses SI units throughout."}
          </p>
        </article>
      </div>
    </section>
  );
}
