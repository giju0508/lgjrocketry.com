import { Link } from "react-router-dom";
import { aboutContent } from "../content/siteContent";
import { ajr1AwardUrl } from "../content/projects";
import ExperienceTimeline from "../features/about/ExperienceTimeline";
import ProgressiveImage from "../components/ui/ProgressiveImage";
import "./About.css";

export default function About() {
  const [introduction, ...paragraphs] = aboutContent.paragraphs;

  return (
    <div className="wrap page about-page">
      <section className="about-profile">
        <div>
          <p className="kicker">{aboutContent.title}</p>
          <h1>
            Lee Giju<span>.</span>
          </h1>
          <p className="about-intro" lang="ko">
            {introduction}
          </p>
        </div>
        <ProgressiveImage
          src="/images/ajr2/ajr2_main.jpg"
          alt="AJR-2 on the launch rail"
          className="about-photo"
          imageClassName="object-cover object-center"
          sizes="(min-width: 1500px) 630px, (min-width: 820px) 42vw, 90vw"
          priority
        />
      </section>

      <div className="about-story" lang="ko">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          제가 실제로 설계하고 시험한 내용은{" "}
          <Link to="/projects" lang="en">
            Projects
          </Link>{" "}
          탭에서 확인해보실 수 있습니다.
        </p>
      </div>

      <section className="about-experience about-award" aria-labelledby="awards">
        <h2 id="awards">Awards</h2>
        <div lang="ko">
          <p className="experience-period">2024. 08 · AJOURO</p>
          <h3>제22회 전국항공우주과학경진대회</h3>
          <p>대학생 로켓발사대회 부문 동상(4등) · 아주로 팀 수상</p>
          <div className="award-links">
            <Link to="/projects/ajr1">AJR-1 프로젝트</Link>
            <a href={ajr1AwardUrl} target="_blank" rel="noreferrer">
              아주대학교 수상 기사 ↗
            </a>
          </div>
        </div>
      </section>
      <ExperienceTimeline />
    </div>
  );
}
