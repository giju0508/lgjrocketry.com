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
    description: "Explore Lee Giju’s rocket propulsion portfolio, with liquid engines, solid motors, sounding rocket flight records and engineering software.",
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
    heading: "Software – LPA, Solforge and CalForge",
    description: "Explore Lee Giju’s engineering software, including LGJ Propulsion Analysis, Solforge and CalForge. See the LPA interface and find public releases.",
    subtitle: "LPA · Solforge · CalForge",
    photo: "/images/software/lpa.png",
    image: "/social/software.jpg",
  },
  {
    path: "/about",
    title: "About Lee Giju",
    description: "Read about Lee Giju’s engineering experience, work with Ajou University’s AJOURO rocket club and competition awards.",
    subtitle: "Experience and awards",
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
    description: "액체 추진, 고체 모터, 사운딩 로켓 프로젝트와 비행 기록, 직접 개발한 소프트웨어를 소개합니다.",
    subtitle: "로켓 추진 포트폴리오",
  },
  "/projects": {
    title: groupsKo.all,
    heading: "추진 및 비행체 프로젝트",
    description: "액체 추진, 고체 모터, 점화기, 비행체 프로젝트의 사진과 시험 기록, 개발 과정을 살펴보세요.",
    subtitle: "프로젝트 모음",
  },
  "/software": {
    title: "소프트웨어",
    heading: "소프트웨어 – LPA, Solforge, CalForge",
    description: "직접 개발한 공학 소프트웨어 LPA, Solforge, CalForge를 소개합니다. LPA 화면과 공개 버전을 확인할 수 있습니다.",
  },
  "/about": {
    title: "Lee Giju 소개",
    description: "로켓 추진 시스템 개발 경험과 아주대학교 로켓 동아리 AJOURO 활동, 주요 경력과 수상 이력을 소개합니다.",
    subtitle: "경력과 수상 이력",
  },
  "/contact": {
    title: "연락처",
    description: "LGJ Rocketry의 프로젝트 및 협업에 관한 문의를 남기거나 이메일과 소셜 미디어 연락처를 확인하세요.",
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
