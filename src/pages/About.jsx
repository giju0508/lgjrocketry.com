import { Link } from "react-router-dom";
import { useKorean } from "../lib/locale";
import { aboutContent } from "../content/siteContent";
import { ajr1AwardUrl, projectsById } from "../content/projects";
import ExperienceTimeline from "../features/about/ExperienceTimeline";
import ProgressiveImage from "../components/ui/ProgressiveImage";
import "./About.css";

export default function About() {
  const ko = useKorean();
  const [introduction, ...paragraphs] = aboutContent[ko ? "ko" : "en"];

  return (
    <div className="wrap page about-page">
      <section className="about-profile">
        <div>
          <p className="kicker">{ko ? "자기소개" : "About Me"}</p>
          <h1>
            Lee Giju<span>.</span>
          </h1>
          <p className="about-intro">
            {introduction}
          </p>
        </div>
        <ProgressiveImage
          src="/images/ajr2/ajr2_main.jpg"
          alt={ko ? "발사 레일에 장착된 AJR-2" : "AJR-2 on the launch rail"}
          className="about-photo"
          imageClassName="object-cover object-center"
          sizes="(min-width: 1500px) 630px, (min-width: 820px) 42vw, 90vw"
          priority
        />
      </section>

      <div className="about-story">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <section className="about-experience about-award" aria-labelledby="awards">
        <h2 id="awards">{ko ? "수상 이력" : "Awards"}</h2>
        <div>
          <p className="experience-period">{ko ? "2024. 08" : "Aug 2024"} · AJOURO</p>
          <h3>{ko ? "제22회 전국항공우주과학경진대회" : "22nd National Aerospace Science Competition"}</h3>
          <p>
            {ko
              ? "대학생 로켓발사대회 부문 동상(4등) · 아주로 팀 수상"
              : "AJOURO won bronze (4th place) in the university rocket launch competition."}
          </p>
          <div className="award-links">
            <Link to={projectsById.ajr1.path}>{ko ? "AJR-1 프로젝트" : "AJR-1 project"}</Link>
            <a href={ajr1AwardUrl} target="_blank" rel="noreferrer">
              {ko ? "아주대학교 수상 기사" : "Ajou University news (Korean)"} ↗
            </a>
          </div>
        </div>
      </section>
      <ExperienceTimeline />
    </div>
  );
}
