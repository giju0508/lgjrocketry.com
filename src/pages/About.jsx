import { Link } from "react-router-dom";
import { useKorean } from "../lib/locale";
import { aboutContent } from "../content/siteContent";
import { ajr1AwardUrl, projectsById } from "../content/projects";
import ExperienceTimeline from "../features/about/ExperienceTimeline";
import ConferencePresentations from "../features/about/ConferencePresentations";
import ProgressiveImage from "../components/ui/ProgressiveImage";
import "./About.css";

const awards = [
  {
    year: 2024,
    ko: ["제33회 전국대학교로켓발사대회", "동상(한국과학우주청소년단 총재상) · 4위"],
    en: ["33rd NURA National University Rocket Launch Competition", "Bronze Award (4th Place)"],
    project: projectsById.ajr1,
    article: ajr1AwardUrl,
  },
  {
    year: 2025,
    ko: ["제34회 전국대학교로켓발사대회", "종합 1위"],
    en: ["34th NURA National University Rocket Launch Competition", "1st Place"],
  },
  {
    year: 2025,
    ko: ["제34회 전국대학교로켓학술대회", "종합 3위"],
    en: ["34th NURA National University Rocket Academic Conference", "3rd Place"],
  },
  {
    year: 2026,
    ko: ["제35회 전국대학교로켓학술대회", "후원사상(LIG풍산프로테크㈜ 대표이사상)"],
    en: ["35th NURA National University Rocket Academic Conference", "Sponsor Award (LIG Poongsan Protech)"],
  },
  {
    year: 2026,
    date: { iso: "2026-09-12", ko: "2026년 9월 12일", en: "September 12, 2026" },
    ko: ["2026년 KASA 우주항공 학술 경연대회", "대학부 우수상 · 한국과학창의재단 이사장 수여"],
    en: ["2026 KASA Aerospace Academic Competition", "Excellence Award, University Division · KOSAC"],
  },
].reverse();

export default function About() {
  const ko = useKorean();
  const language = ko ? "ko" : "en";
  const [introduction, ...paragraphs] = aboutContent[language];

  return (
    <div className="wrap page about-page">
      <section className="about-profile">
        <div>
          <p className="kicker">{ko ? "자기소개" : "About Me"}</p>
          <h1>
            {ko ? "이기주" : "Lee Giju"}<span>.</span>
          </h1>
          <p className="about-intro">
            {introduction}
          </p>
        </div>
        <ProgressiveImage
          src="/images/ajr-2/ajr-2-main.jpg"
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

      <div className="about-timelines">
        <ExperienceTimeline />
        <section className="about-experience about-award" aria-labelledby="awards">
          <h2 id="awards">{ko ? "수상 이력" : "Awards"}</h2>
          <ol>
            {awards.map((award) => {
              const [event, result] = award[language];
              return (
                <li key={event}>
                  <time className="experience-period" dateTime={award.date?.iso ?? String(award.year)}>
                    {award.date?.[language] ?? award.year}
                  </time>
                  <div>
                    <h3>{event}</h3>
                    <p>{result}</p>
                    {award.project && (
                      <div className="award-links">
                        <Link to={award.project.path}>{ko ? "AJR-1 프로젝트" : "AJR-1 project"}</Link>
                        <a href={award.article} target="_blank" rel="noreferrer">
                          {ko ? "아주대학교 수상 소식" : "Ajou University news (Korean)"} ↗
                        </a>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
      <ConferencePresentations />
    </div>
  );
}
