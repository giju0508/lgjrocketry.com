import { RiGithubFill, RiInstagramFill, RiLinkedinBoxFill, RiYoutubeFill } from "react-icons/ri";

export const aboutContent = {
  en: [
    "I’m a rocket propulsion engineer. I enjoy taking an idea through design, building the hardware myself and seeing how it performs in a test.",
    "I’ve designed, built and tested solid motors of different sizes. I focused on how the components, including the nozzle and casing, worked together to improve performance and reliability. I’ve also designed motors for other teams and advised them from ground testing through flight.",
    "My liquid propulsion work includes several injector designs, including pintle injectors, and combustors with regenerative or ablative cooling. I led the Vulcan-200 team through the manufacture and ground testing of a small, metal 3D-printed gas–gas combustor.",
    "I became interested in additive manufacturing while operating a directed energy deposition (DED) metal 3D printer. That experience still shapes how I approach combustor design. I consider the printing process from the first sketches.",
  ],
  ko: [
    "저는 로켓 추진 시스템을 개발하는 엔지니어입니다. 머릿속 아이디어를 바탕으로 직접 하드웨어를 설계하고 제작해 시험하는 과정을 좋아합니다.",
    "다양한 크기의 고체 모터를 직접 설계하고 제작해 시험해 왔습니다. 노즐과 케이싱을 비롯한 구성품을 함께 검토하며 모터의 성능과 신뢰성을 높이는 데 집중했습니다. 다른 팀의 모터 설계를 맡거나 기술 자문을 제공하면서 지상 시험부터 비행까지 함께하기도 했습니다.",
    "액체 추진 분야에서는 핀틀 인젝터를 비롯한 여러 인젝터와 재생 냉각 및 삭마 냉각 방식의 연소기를 설계했습니다. Vulcan-200 프로젝트에서는 팀장을 맡아 소형 가스–가스 연소기를 금속 적층 제조 방식으로 제작하고 지상 시험까지 마쳤습니다.",
    "DED 방식의 금속 3D 프린터를 직접 운용하면서 적층 제조에 관심을 갖게 됐습니다. 이후에는 연소기를 설계할 때부터 출력 공정의 특성을 고려해 형상을 정하고 있습니다.",
  ],
};

export const experienceTimeline = (ko) => [
  {
    id: 1,
    role: ko ? "경기북과학고등학교 졸업" : "High School Graduate",
    company: ko ? "경기북과학고등학교" : "Gyeonggi Buk Science High School",
    period: ko ? "2021. 02 — 2024. 02" : "Feb 2021 — Feb 2024",
    description: ko
      ? "항공우주 분야에 관심이 있어 경기북과학고등학교에 진학했습니다. 물리와 공학을 공부하면서 특히 로켓 추진에 흥미를 느꼈습니다."
      : "My interest in aerospace led me to Gyeonggi Buk Science High School. Studying physics and engineering there drew me to rocket propulsion.",
  },
  {
    id: 2,
    role: ko ? "아주대학교 학부생" : "Undergraduate Student",
    company: ko ? "아주대학교" : "Ajou University",
    period: ko ? "2024. 03 — 현재" : "Mar 2024 — Present",
    description: ko
      ? "아주대학교 국방디지털융합학과 10기로 재학 중입니다."
      : "I’m part of the tenth cohort in Ajou University’s Department of Military Digital Convergence.",
  },
  {
    id: 3,
    role: ko ? "추진 시스템 개발 및 기술 자문" : "Propulsion Engineer & Advisor",
    company: "AJOURO",
    companyUrl: "https://www.instagram.com/ajou_ro/",
    period: ko ? "2024. 06 — 현재" : "Jun 2024 — Present",
    description: ko
      ? "아주대학교 로켓 동아리 AJOURO에서 추진 시스템 개발을 맡고 있습니다. 동체와 발사대를 비롯한 로켓 시스템 전반의 설계와 시험에 관해 팀원들에게 조언하고 있습니다."
      : "I develop propulsion systems for AJOURO, Ajou University’s rocketry club. I also advise teammates on design and testing across the project, including the airframe and launch pad.",
  },
  {
    id: 4,
    role: ko ? "냉각 설계 엔지니어 · 파트타임" : "Part-Time Cooling Engineer",
    company: "VF Space",
    companyUrl: "https://vfspacerkt.com/",
    period: ko ? "2024. 02 — 2024. 08" : "Feb 2024 — Aug 2024",
    description: ko
      ? "3 kN급 LOX/Kerosene 재생 냉각 연소기 설계를 맡았습니다."
      : "I designed a regeneratively cooled 3 kN-class LOX/kerosene combustor.",
  },
  {
    id: 5,
    role: ko ? "추진 시스템 및 적층 제조 엔지니어" : "Propulsion Engineer & Additive Manufacturing Engineer",
    company: "VF Space",
    companyUrl: "https://vfspacerkt.com/",
    period: ko ? "2024. 08 — 2024. 12" : "Aug 2024 — Dec 2024",
    description: ko
      ? "3 kN급 LOX/Kerosene 연소기 개발과 WLAM 방식의 금속 3D 프린터 운용 및 시험을 맡았습니다."
      : "I worked on the 3 kN-class LOX/kerosene combustor and operated and tested a WLAM metal 3D printer.",
  },
  {
    id: 6,
    role: ko ? "프로젝트 매니저 및 추진 시스템 엔지니어" : "Project Manager & Propulsion Engineer",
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
