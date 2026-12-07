import { projects, projectsById } from "./projects";
import { groups } from "../lib/projectCategories";

export const origin = "https://www.lgjrkt.com";

export const pages = [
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
    title: "LGJ Propulsion Analysis",
    description: "A look at LPA, Lee Giju’s Windows desktop application for preliminary liquid rocket propulsion analysis. View the interface and GitHub project.",
    subtitle: "Software · Windows",
    photo: "/images/software/lpa.png",
    image: "/social/software.jpg",
  },
  {
    path: "/about",
    title: "About Lee Giju",
    description: "로켓 추진 시스템 개발 경험과 아주대학교 로켓 동아리 AJOURO 활동, 주요 경력과 수상 이력을 소개합니다.",
    subtitle: "Experience and awards",
    photo: "/images/ajr2/ajr2_main.jpg",
    image: "/social/about.jpg",
    locale: "ko_KR",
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
    path: "/projects/" + project.id,
    title: project.title,
    heading: project.group === "flight"
      ? project.title + " – NURA " + project.year + " Sounding Rocket"
      : project.title,
    description: project.summary,
    subtitle: groups[project.group] + " · " + project.year,
    photo: project.images[project.cardImage],
    image: "/social/" + project.id + ".jpg",
  })),
];
