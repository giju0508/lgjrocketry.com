import { RiGithubFill, RiInstagramFill, RiLinkedinBoxFill, RiYoutubeFill } from "react-icons/ri";

export const aboutContent = {
  en: [
    "I’m a rocket propulsion engineer and an undergraduate at Ajou University. I develop propulsion systems and advise the team at AJOURO, the university’s rocketry club. Outside the club, I’ve worked on several independent propulsion projects, including Vulcan-200.",
    "I’ve designed, built and tested solid rocket motors of several sizes, reviewing the nozzle, casing and other components as part of each design. I’ve also designed motors for other teams and advised them on ground tests and flights.",
    "In liquid propulsion, I’ve designed injectors, including pintle injectors, and combustors with regenerative or ablative cooling. On Vulcan-200, I led the team that built and ground-tested a small metal 3D-printed gas–gas combustor.",
    "I’ve operated a directed energy deposition (DED) metal 3D printer. For additively manufactured combustors, I consider the printing process early in the design of the chamber geometry.",
  ],
  ko: [
    "로켓 추진기관을 개발하는 엔지니어입니다. 아주대학교 국방디지털융합학과에 재학 중이며, 교내 로켓 동아리 아주로(AJOURO)에서 추진기관 개발과 기술 자문을 맡고 있습니다. 동아리 활동 외에도 Vulcan-200을 비롯한 여러 개인 프로젝트를 진행해 왔습니다.",
    "여러 크기의 고체 로켓 모터를 직접 설계·제작하고 시험했습니다. 설계 단계에서 노즐과 케이싱 등 주요 구성품을 함께 검토했습니다. 다른 팀의 모터 설계와 지상시험·비행 자문도 맡았습니다.",
    "액체추진 분야에서는 핀틀형을 비롯한 여러 인젝터와 재생냉각·삭마냉각 연소기를 설계했습니다. Vulcan-200 팀장을 맡아 금속 적층제조 방식으로 소형 가스–가스 연소기를 제작하고 지상시험을 진행했습니다.",
    "DED 방식의 금속 3D 프린터를 직접 운용했습니다. 적층제조로 연소기를 제작할 때는 설계 단계에서부터 출력 공정의 특성을 고려해 형상을 정합니다.",
  ],
};

export const experienceTimeline = (ko) => [
  {
    id: 1,
    role: ko ? "고등학교 졸업" : "High School Diploma",
    company: ko ? "경기북과학고등학교" : "Gyeonggi Buk Science High School",
    period: ko ? "2021. 02 — 2024. 02" : "Feb 2021 — Feb 2024",
    description: ko
      ? "물리와 공학을 공부했습니다."
      : "I studied physics and engineering.",
  },
  {
    id: 4,
    role: ko ? "냉각 설계 엔지니어 · 파트타임" : "Part-Time Cooling Engineer",
    company: "VF Space",
    companyUrl: "https://vfspacerkt.com/",
    period: ko ? "2024. 02 — 2024. 08" : "Feb 2024 — Aug 2024",
    description: ko
      ? "3 kN급 LOX/Kerosene 재생냉각 연소기를 설계했습니다."
      : "I designed a regeneratively cooled 3 kN-class LOX/kerosene combustor.",
  },
  {
    id: 2,
    role: ko ? "학부 재학" : "Undergraduate Student",
    company: ko ? "아주대학교" : "Ajou University",
    period: ko ? "2024. 03 — 현재" : "Mar 2024 — Present",
    description: ko
      ? "국방디지털융합학과 10기입니다."
      : "I’m in the tenth cohort of the Department of Military Digital Convergence.",
  },
  {
    id: 3,
    role: ko ? "추진기관 개발 및 기술 자문" : "Propulsion Engineer & Advisor",
    company: "AJOURO",
    companyUrl: "https://www.instagram.com/ajou_ro/",
    period: ko ? "2024. 06 — 현재" : "Jun 2024 — Present",
    description: ko
      ? "추진기관을 개발하고 동체와 발사대를 비롯한 로켓 시스템 전반의 설계·시험에 관해 자문합니다."
      : "I develop propulsion systems and advise the team on design and testing across the project, including the airframe and launch pad.",
  },
  {
    id: 5,
    role: ko ? "추진기관 및 적층제조 엔지니어" : "Propulsion and Additive Manufacturing Engineer",
    company: "VF Space",
    companyUrl: "https://vfspacerkt.com/",
    period: ko ? "2024. 08 — 2024. 12" : "Aug 2024 — Dec 2024",
    description: ko
      ? "3 kN급 LOX/Kerosene 연소기 개발을 맡았습니다. WLAM 방식의 금속 3D 프린터도 운용하고 시험했습니다."
      : "I worked on the 3 kN-class LOX/kerosene combustor and operated and tested a WLAM metal 3D printer.",
  },
  {
    id: 6,
    role: ko ? "프로젝트 매니저 및 추진기관 엔지니어" : "Project Manager & Propulsion Engineer",
    company: "VF Space",
    companyUrl: "https://vfspacerkt.com/",
    period: ko ? "2025. 01 — 2025. 04" : "Jan 2025 — Apr 2025",
    description: ko
      ? "사운딩 로켓 프로젝트를 총괄하며 액체 연소기 시스템과 동체 개발을 맡았습니다."
      : "I managed a sounding rocket project and was responsible for developing the liquid propellant combustor system and airframe.",
  },
];

export const contactContent = {
  phone: "+82 10-7109-0397",
  email: "giju0508@gmail.com",
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/giju0508",
      icon: RiGithubFill,
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@LGJRocketry",
      icon: RiYoutubeFill,
    },
    {
      name: "Instagram",
      url: "https://instagram.com/lgj_rocketry",
      icon: RiInstagramFill,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/giju-lee-08a721342/",
      icon: RiLinkedinBoxFill,
    },
  ],
};
