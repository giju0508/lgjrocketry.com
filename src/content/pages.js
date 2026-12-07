import { projects, projectsById } from "./projects";
import { groups, groupsKo } from "../lib/projectCategories";
import { localizeProject } from "./projectsKo";
import { localizedPath } from "../lib/locale";

export const origin = "https://www.lgjrkt.com";

const english = [
  {
    path: "/",
    title: "LGJ Rocketry",
    heading: "LGJ Rocketry | Lee Giju’s Rocket Propulsion Portfolio",
    description: "Lee Giju’s work on liquid rocket combustors, solid rocket motors, sounding rocket flights and propulsion analysis software.",
    subtitle: "Lee Giju · Engineering portfolio",
    photo: projectsById.vulcan_200.images[0],
    image: "/social/home.jpg",
  },
  {
    path: "/projects",
    title: "All Projects",
    heading: "Propulsion and Flight Projects",
    description: "Browse Lee Giju’s liquid engine, solid motor, ignitor and flight vehicle projects by category, with photos, test records and project notes.",
    subtitle: "Project archive",
    photo: projectsById.ajr3.images[0],
    image: "/social/projects.jpg",
  },
  {
    path: "/software",
    title: "Software",
    heading: "Software – LPA, HyForge, Solforge and CalForge",
    description: "Development notes and features for LPA, HyForge, Solforge and CalForge, with links to the public LPA and HyForge repositories.",
    subtitle: "LPA · HyForge · Solforge · CalForge",
    photo: "/images/software/lpa.png",
    image: "/social/software.jpg",
  },
  {
    path: "/about",
    title: "About Lee Giju",
    description: "Lee Giju’s education, engineering work, role at Ajou University’s AJOURO rocketry club, awards and presentations at Korean Society of Propulsion Engineers conferences.",
    subtitle: "Experience, awards and conference presentations",
    photo: "/images/ajr-2/ajr-2-main.jpg",
    image: "/social/about.jpg",
  },
  {
    path: "/contact",
    title: "Contact Lee Giju",
    description: "Contact Lee Giju about LGJ Rocketry projects and collaborations. Find the contact form, email address and social profiles.",
    subtitle: "Get in touch",
    photo: null,
    image: "/social/contact.jpg",
  },
  ...projects.map((project) => ({
    path: project.path,
    title: project.title,
    heading: project.group === "flight"
      ? project.title + " – NURA " + project.year + " Sounding Rocket"
      : project.title,
    description: project.summary,
    subtitle: groups[project.group] + " · " + project.year,
    photo: project.images[project.cardImage],
    image: "/social/" + project.slug + ".jpg",
  })),
];

const korean = {
  "/": {
    title: "LGJ Rocketry",
    heading: "LGJ Rocketry | 로켓 추진 포트폴리오",
    description: "이기주의 로켓 추진기관 개발 포트폴리오. 액체로켓 연소기와 고체 모터 개발 과정, 사운딩 로켓 비행 기록, 추진기관 해석 소프트웨어를 정리했습니다.",
    subtitle: "로켓 추진 포트폴리오",
  },
  "/projects": {
    title: groupsKo.all,
    heading: "추진기관 및 비행체 프로젝트",
    description: "액체로켓 엔진과 연소기, 고체 모터, 점화기의 개발 및 시험 기록과 아주로 사운딩 로켓의 비행 기록을 정리했습니다.",
    subtitle: "프로젝트 모음",
  },
  "/software": {
    title: "소프트웨어",
    heading: "소프트웨어 – LPA, HyForge, Solforge, CalForge",
    description: "추진기관 해석 프로그램 LPA, HyForge, Solforge, CalForge의 개발 배경과 주요 기능, 소스 코드 공개 현황입니다.",
  },
  "/about": {
    title: "이기주 소개",
    description: "이기주의 학력과 경력, 아주대학교 로켓 동아리 아주로(AJOURO)에서 맡은 업무, 수상 이력과 한국추진공학회 발표 기록입니다.",
    subtitle: "경력, 수상 및 학술 발표",
  },
  "/contact": {
    title: "연락처",
    description: "LGJ Rocketry 프로젝트 및 협업 문의 양식과 이기주의 이메일, 소셜 미디어 계정입니다.",
    subtitle: "문의 및 협업",
  },
};

for (const project of projects) {
  korean[project.path] = {
    heading: project.group === "flight"
      ? project.title + " – NURA " + project.year + " 사운딩 로켓"
      : project.title + " – " + groupsKo[project.group],
    description: localizeProject(project).summary,
    subtitle: groupsKo[project.group] + " · " + project.year,
  };
}

export const pages = [
  ...english,
  ...english.map((page) => ({
    ...page,
    ...korean[page.path],
    path: localizedPath(page.path, true),
    locale: "ko_KR",
  })),
];
