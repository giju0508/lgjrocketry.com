import { Link } from "react-router-dom";
import { projectsById } from "../../content/projects";
import { useKorean } from "../../lib/locale";

const fall = {
  date: "2026-11-27",
  ko: "한국추진공학회 2026년도 추계학술대회",
  en: "2026 KSPE Fall Conference",
};

const presentations = [
  {
    conference: fall,
    format: { ko: "구두 발표", en: "Oral presentation" },
    // The conference program and final slides differ from the submitted abstract.
    title: {
      ko: "GOX/GCH₄ 연소기의 시동 과도유동 및 분리형 점화기 조기 이탈 위험성 분석",
      en: "Analysis of Start-Up Transient Flow in a GOX/GCH₄ Combustor and Premature Detachment Risk of a Detachable Igniter",
    },
    coauthors: {
      ko: "김윤채, 박원비, 홍정기, 유현수",
      en: "Yoonchae Kim, Wonbee Park, Jeonggi Hong, Hyunsoo Yoo",
    },
  },
  {
    conference: fall,
    format: { ko: "포스터 발표", en: "Poster presentation" },
    title: {
      ko: "액체로켓 추력실 예비설계를 위한 성능·열해석 프로그램 LPA의 개발",
      en: "Development of LPA for Performance and Thermal Analysis in the Preliminary Design of Liquid Rocket Thrust Chambers",
    },
    coauthors: { ko: "김윤채", en: "Yoonchae Kim" },
    link: { path: "/software#LPA", ko: "LPA 소프트웨어", en: "LPA software" },
  },
  {
    conference: {
      date: "2026-05-22",
      ko: "한국추진공학회 2026년도 춘계학술대회",
      en: "2026 KSPE Spring Conference",
    },
    format: { ko: "포스터 발표", en: "Poster presentation" },
    title: {
      ko: "적층제조 기반 200 N급 GOX/GCH₄ 연소기의 설계, 제작 및 연소시험",
      en: "Design, Fabrication, and Hot Firing Test of an Additively Manufactured 200 N-Class GOX/GCH₄ Combustor",
    },
    coauthors: {
      ko: "박재형, 박원비, 김윤채, 유현수",
      en: "Jaehyung Park, Wonbee Park, Yoonchae Kim, Hyunsoo Yoo",
    },
    link: { path: projectsById.vulcan_200.path, ko: "Vulcan-200 프로젝트", en: "Vulcan-200 project" },
  },
];

export default function ConferencePresentations() {
  const ko = useKorean();
  const lang = ko ? "ko" : "en";
  const dates = new Intl.DateTimeFormat(ko ? "ko-KR" : "en-US", {
    dateStyle: "long", timeZone: "UTC",
  });

  return (
    <section className="about-experience about-presentations" aria-labelledby="presentations">
      <h2 id="presentations">{ko ? "학술 발표" : "Conference Presentations"}</h2>
      <ol>
        {presentations.map(({ conference, format, title, coauthors, link }) => (
          <li key={title.en}>
            <div className="presentation-meta">
              <time className="experience-period" dateTime={conference.date}>
                {dates.format(new Date(conference.date))}
              </time>
              <span>{format[lang]}</span>
            </div>
            <div>
              <p className="presentation-conference">{conference[lang]}</p>
              <h3>{title[lang]}</h3>
              <p><strong>{ko ? "이기주" : "Giju Lee"}</strong>, {coauthors[lang]}</p>
              {link && <Link to={link.path}>{link[lang]} <span aria-hidden="true">→</span></Link>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
