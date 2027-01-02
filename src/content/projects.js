import { normalizeAssetPath } from "../lib/assets";
import ajr3kGallery from "./ajr-3k-gallery.json";

export const ajr1AwardUrl =
  "https://www.ajou.ac.kr/kr/ajou/studentNews.do?mode=view&articleNo=341386&title=%EC%86%8C%ED%95%99%ED%9A%8C+%EC%95%84%EC%A3%BC%EB%A1%9C%2C+%E2%80%98%EC%A0%9C22%ED%9A%8C+%EC%A0%84%EA%B5%AD%ED%95%AD%EA%B3%B5%EC%9A%B0%EC%A3%BC%EA%B3%BC%ED%95%99%EA%B2%BD%EC%A7%84%EB%8C%80%ED%9A%8C%E2%80%99+%EC%88%98%EC%83%81";

const buildDescription = (lines) => lines.join("\n");

function projectLinks(links, videos) {
  const resources = links.filter((link) => link.url && link.url !== "#");
  for (const { youtube, title } of videos) {
    if (!youtube) continue;
    const url = `https://youtu.be/${youtube}`;
    if (!resources.some((link) => link.url === url)) {
      resources.push({ name: title, url });
    }
  }
  return resources;
}

const buildProject = ({
  id,
  slug,
  group,
  specs,
  team,
  contributors = [],
  motorId,
  relatedIds = [],
  title,
  subtitle,
  role,
  year,
  summary,
  stage,
  videos = [],
  models = [],
  modelsBeforeFootage = false,
  cardImage = 0,
  plots = [],
  images = [],
  captions = [],
  imageAlts = [],
  descriptionLines,
  links = [],
}) => ({
  id,
  slug,
  path: "/projects/" + slug,
  group,
  specs,
  team,
  contributors,
  motorId,
  relatedIds,
  title,
  subtitle,
  role,
  year,
  summary,
  stage,
  videos,
  models,
  modelsBeforeFootage,
  cardImage,
  plots,
  images: [...images, ...plots.map((plot) => plot.src)].map((path) => normalizeAssetPath(path)),
  imageAlts,
  captions: plots.length
    ? [
        ...images.map((_, i) => captions[i] || ""),
        ...plots.map((plot) => `${plot.test} · ${plot.label}`),
      ]
    : captions,
  description: buildDescription(descriptionLines),
  links: projectLinks(links, videos),
});

const ajouroMotorSpecs = {
  Casing: "6061-T6",
  "Forward closure": "6061-T6",
  Nozzle: "STS304",
  "Pressure port (ground test model)": '1/8" NPT · Forward closure',
};

export const projects = [
  buildProject({
    id: "pallas_mini",
    slug: "pallas-mini",
    videos: [{ youtube: "1du52inQEJk", title: "Static fire" }],
    team: "AJOURO",
    group: "solid",
    specs: {
      "Motor class": "I152",
      Propellant: "KNSB",
      Thrust: "152 N",
      "Total mass": "1.00 kg",
      "Propellant mass fraction": "Approx. 40%",
      "Specific impulse": "107 s",
      ...ajouroMotorSpecs,
    },
    summary: "AJOURO’s first solid rocket motor, verified in five static fires and two flights.",
    stage: "Flight Proven",
    title: "Pallas Mini",
    subtitle: "AJOURO’s First I-Class KNSB Motor",
    role: "Propulsion system development",
    year: "2024",
    images: [
      "/images/pallas-mini/pallas-mini-main.png",
      "/images/pallas-mini/pallas-mini-thrust-curve.png",
      "/images/pallas-mini/pallas-mini-after-static-fire.jpg",
      "/images/pallas-mini/pallas-mini-cross-section-02.png",
      "/images/pallas-mini/pallas-mini-cross-section-01.png",
      "/images/pallas-mini/pallas-mini-view.png",
    ],
    descriptionLines: [
      "Pallas Mini was AJOURO’s first I-class KNSB solid rocket motor. It used a four-segment BATES grain for a neutral thrust profile.",
      "",
      "The motor achieved at least 92% efficiency relative to the design value and was flight-tested on both AJR-1 and AJR-2.",
    ],
    links: [
      {
        name: "Pallas Mini clip",
        url: "https://www.instagram.com/reel/C9Z9RQeB2ds/",
      },
      {
        name: "Design File",
        url: "#",
      },
    ],
  }),
  buildProject({
    id: "ajr1",
    slug: "ajr-1",
    videos: [{ youtube: "f6b4FRlGqX4", title: "Flight video" }],
    motorId: "pallas_mini",
    team: "AJOURO",
    group: "flight",
    specs: {
      "Vehicle class": "300 m sounding rocket",
      "Flight event": "NURA 2024",
      "Reported altitude": "Approx. 250 m",
      "Recovery outcome": "Recovered",
      Avionics: "Pixhawk",
    },
    summary: "AJOURO launched and recovered its first 300 m-class sounding rocket at NURA 2024.",
    stage: "Flight Proven",
    title: "AJR-1",
    subtitle: "AJOURO’s First Sounding Rocket for NURA",
    role: "Propulsion system development and technical advice on vehicle systems",
    year: "2024",
    images: [
      "/images/ajr-1/ajr-1-main.jpg",
      "/images/ajr-1/ajr-1-gallery-01.png",
      "/images/ajr-1/ajr-1-gallery-02.png",
      "/images/ajr-1/ajr-1-gallery-03.jpg",
      "/images/ajr-1/ajr-1-gallery-04.jpg",
      "/images/ajr-1/ajr-1-gallery-05.png",
      "/images/ajr-1/ajr-1-gallery-06.jpg",
    ],
    descriptionLines: [
      "AJR-1 was AJOURO’s first 300 m-class sounding rocket. It used Pixhawk for avionics and a servo-operated fairing for recovery. The team successfully launched and recovered AJR-1 at NURA 2024.",
    ],
    links: [
      {
        name: "Flight video",
        url: "https://youtu.be/f6b4FRlGqX4",
      },
      {
        name: "Flight clip",
        url: "https://youtube.com/shorts/ARVEHhoLQ3k?si=o92ngrxS1qNRs1OR",
      },
      {
        name: "AJOURO bronze award (4th place)",
        url: ajr1AwardUrl,
      },
    ],
  }),
  buildProject({
    id: "helios03",
    slug: "helios-0-3",
    relatedIds: ["asi"],
    team: "VF Space",
    group: "liquid",
    specs: {
      Type: "Engine",
      Thrust: "3 kN",
      Propellants: "LOX/Kerosene",
      "Chamber pressure": "15 bar",
      "O/F ratio": "2.2",
      Manufacturing: "Powder bed fusion",
      Material: "STS316L",
    },
    summary: "Helios 0.3 is VF Space’s 3 kN LOX/kerosene rocket engine. I designed its regeneratively cooled combustor.",
    stage: "Combustor model built",
    title: "Helios 0.3",
    subtitle: "3 kN LOX/Kerosene Engine",
    role: "Combustor design and supplier coordination",
    year: "2024",
    images: ["/images/helios-0-3/helios-0-3-main.jpg"],
    descriptionLines: [
      "Helios 0.3 is VF Space’s 3 kN LOX/kerosene rocket engine. I designed the regeneratively cooled combustor and worked directly with the 3D printing supplier.",
      "",
      "The combustor model was made from STS316L stainless steel using powder bed fusion (PBF).",
    ],
    links: [
      {
        name: "Design File",
        url: "#",
      },
    ],
  }),
  buildProject({
    id: "asi",
    slug: "methane-torch-ignitor",
    videos: [{ youtube: "Z7pxDd2Fwcc", title: "Ground test" }],
    group: "ignitor",
    specs: {
      Type: "Augmented spark ignitor",
      Propellants: "GOX/GCH4",
      Application: "Helios 0.3",
      Construction: "One-piece, billet-machined",
      "Test record": "Ground test",
    },
    summary: "A gas–gas spark ignitor developed and ground-tested for Helios 0.3.",
    stage: "Ground tested",
    title: "Methane Torch Ignitor",
    subtitle: "Augmented-Spark Ignitor for Helios 0.3",
    role: "Project Manager",
    year: "2025",
    images: ["/images/methane-torch-ignitor/methane-torch-ignitor-main.jpg", "/images/methane-torch-ignitor/methane-torch-ignitor-gallery-01.jpg"],
    descriptionLines: [
      "I led the development of a GOX/GCH4 augmented-spark ignitor for Helios 0.3, a 3 kN LOX/kerosene rocket engine.",
      "",
      "The one-piece design, machined from a single billet, was intended to shorten machining lead times and speed up design revisions. We ground-tested the ignitor on its own.",
    ],
  }),
  buildProject({
    id: "ajr2",
    slug: "ajr-2",
    motorId: "pallas_mini",
    team: "AJOURO",
    group: "flight",
    specs: {
      "Vehicle class": "400 m sounding rocket",
      "Flight event": "NURA 2025",
      "Reported altitude": "Approx. 380 m",
      "Recovery outcome": "Recovered",
      Avionics: "Pixhawk",
    },
    summary: "AJOURO launched and recovered this 400 m-class sounding rocket at NURA 2025.",
    stage: "Flight Proven",
    title: "AJR-2",
    subtitle: "AJOURO’s Second Sounding Rocket with a Lighter Airframe",
    role: "Propulsion system development and technical advice on vehicle systems",
    year: "2025",
    images: [
      "/images/ajr-2/ajr-2-main.jpg",
      "/images/ajr-2/ajr-2-gallery-01.jpg",
      "/images/ajr-2/ajr-2-gallery-02.png",
      "/images/ajr-2/ajr-2-gallery-03.jpg",
      "/images/ajr-2/ajr-2-gallery-04.jpg",
      "/images/ajr-2/ajr-2-gallery-05.png",
    ],
    descriptionLines: [
      "AJOURO developed AJR-2 from AJR-1 to reduce mass and simplify field operations. The team replaced the PVC airframe with a cardboard tube and retained the servo-operated fairing for recovery.",
      "",
      "Like AJR-1, AJR-2 was successfully launched and recovered.",
    ],
    links: [
      {
        name: "Flight video",
        url: "https://www.instagram.com/reel/DNKYI02hKgk/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      },
    ],
  }),
  buildProject({
    id: "vulcan_200",
    slug: "vulcan-200",
    modelsBeforeFootage: true,
    models: [
      { name: "Injector", src: "/models/vulcan-200/vulcan-200-injector.glb", poster: "/models/vulcan-200/vulcan-200-injector.webp", orbit: "-32deg 60deg 110%" },
      { name: "Combustor", src: "/models/vulcan-200/vulcan-200-combustor.glb", poster: "/models/vulcan-200/vulcan-200-combustor.webp", orbit: "48deg 66deg 112%" },
      { name: "Bombe Rig", src: "/models/vulcan-200/vulcan-200-bombe-rig.glb", poster: "/models/vulcan-200/vulcan-200-bombe-rig.webp", orbit: "-52deg 68deg 109%" },
      { name: "Combustor Rig", src: "/models/vulcan-200/vulcan-200-combustor-rig.glb", poster: "/models/vulcan-200/vulcan-200-combustor-rig.webp", orbit: "30deg 64deg 95%" },
    ],
    videos: [
      { youtube: "Xx73Hbmmn40", title: "Project overview" },
      { youtube: "xb0DRcWqOaM", title: "All hot-fire attempts" },
    ],
    cardImage: 1,
    group: "liquid",
    specs: {
      Type: "Engine",
      Injector: "Unlike-doublet impinging injector",
      Thrust: "200 N",
      "Design Thrust": "189 N",
      "Chamber pressure": "10 bara",
      "Cooling method": "Heat-Sink",
      Propellants: "GOX/GCH4",
      Manufacturing: "Additive manufacturing",
      Material: "IN718",
    },
    summary: "I led the team that built and ground-tested Vulcan-200, a gas–gas engine with a nominal thrust of 200 N.",
    stage: "Completed",
    title: "Vulcan-200",
    subtitle: "3D-Printed 200 N Methane Engine",
    role: "Project manager and combustor designer",
    contributors: [
      {
        name: "박재형",
        handle: "adrockcuber",
        role: {
          ko: "공급계 설계, 조립 및 운용",
          en: "Feed system design, assembly and operation",
        },
      },
      {
        name: "홍정기",
        handle: "jeonggirocket",
        role: {
          ko: "공급계 설계, 파이로 점화기 개발",
          en: "Feed system design and pyrotechnic igniter development",
        },
      },
      {
        name: "박원비",
        handle: "2bee09",
        role: {
          ko: "전자 제어 시스템 설계 및 개발, 공급계 조립, 단일 인젝터 슐리렌 촬영",
          en: "Electronic control system design and development, feed system assembly and single-injector schlieren imaging",
        },
      },
      {
        name: "김윤채",
        handle: "yoonchaekim__",
        role: {
          ko: "열해석 도구 개발, 공급계 조립",
          en: "Thermal analysis tool development and feed system assembly",
        },
      },
      {
        name: "유현수",
        handle: "hyunsoup_",
        role: {
          ko: "공급계 자문 및 조립, 시험 지휘 및 운용",
          en: "Feed system consultation and assembly, test direction and operations",
        },
      },
    ],
    year: "2025–2026",
    images: [
      "/images/vulcan-200/vulcan-200-static-fire-photo-01.png",
      "/images/vulcan-200/vulcan-200-static-fire-photo-02.jpg",
      "/images/vulcan-200/vulcan-200-engine-top-view.jpg",
      "/images/vulcan-200/vulcan-200-test-stand.jpg",
      "/images/vulcan-200/vulcan-200-test-stand-top-view.jpg",
      "/images/vulcan-200/vulcan-200-workshop.jpg",
      "/images/vulcan-200/vulcan-200-frame-assembly.jpg",
      "/images/vulcan-200/vulcan-200-electronics.jpg",
      "/images/vulcan-200/vulcan-200-lab.jpg",
      "/images/vulcan-200/vulcan-200-field-preparation.jpg",
      "/images/vulcan-200/vulcan-200-field-overview.jpg",
      "/images/vulcan-200/vulcan-200-injector.jpg",
      "/images/vulcan-200/vulcan-200-cad-01.jpg",
      "/images/vulcan-200/vulcan-200-cad-02.jpg",
      "/images/vulcan-200/vulcan-200-cad-section.jpg",
    ],
    captions: [
      "Static fire",
      "Static fire",
      "Top view of the engine after the static fire, showing two welded thermocouples",
      "Engine and test stand",
      "Top view of the test stand",
      "Frame components in the workshop",
      "Assembly in the workshop",
      "Control electronics on the workbench",
      "Camera equipment in the lab",
      "Preparing for the outdoor test",
      "Vulcan-200 at the test site",
      "Unlike-doublet impinging injectors (nominal design on the left, film cooling design on the right)",
      "3D CAD model of the engine",
      "3D CAD model of the engine",
      "Cross section of the engine CAD model",
    ],
    descriptionLines: [
      "I started Vulcan-200 as a personal project after an executive on the additive manufacturing team at [redacted] offered support. Specialists advised me on design for additive manufacturing (DfAM). I used powder bed fusion to produce the IN718 combustor.",
      "",
      "As the project grew, teammates took on electronics, controls and the feed system. I led the team through fabrication and ground testing. I designed the combustor and single-injector test hardware, reviewed the feed system, assigned responsibilities and managed the schedule.",
      "",
      "I also took part in design revisions, component tests, system assembly and operations. I used the ground test results to assess the thermal analysis tool I wrote for the heat-sink combustor.",
    ],
    links: [
      {
        name: "Vulcan-200 clip",
        url: "https://www.instagram.com/reel/Dgk1dXSzcev/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      },
    ],
  }),
  buildProject({
    id: "pallas_l1000e",
    slug: "1kn-lox-ethanol-combustor",
    models: [{
      src: "/models/1kn-lox-ethanol-combustor/1kn-lox-ethanol-combustor.glb",
      poster: "/images/1kn-lox-ethanol-combustor/1kn-lox-ethanol-combustor-main.jpg",
    }],
    group: "liquid",
    specs: {
      Type: "Combustor",
      Thrust: "1 kN",
      Propellants: "LOX/Ethanol",
      Manufacturing: "Additive manufacturing",
      Material: "IN718",
    },
    summary: "An independent project to develop a regeneratively cooled LOX/Ethanol combustor. The first print is complete.",
    stage: "Development",
    title: "1 kN LOX/Ethanol Combustor",
    subtitle: "1 kN LOX/Ethanol Engine Demonstrator",
    role: "Combustor development and thermal analysis",
    year: "2026",
    images: [
      "/images/1kn-lox-ethanol-combustor/1kn-lox-ethanol-combustor-main.jpg",
      "/images/1kn-lox-ethanol-combustor/1kn-lox-ethanol-combustor-gallery-01.png",
      "/images/1kn-lox-ethanol-combustor/1kn-lox-ethanol-combustor-gallery-02.png",
      "/images/1kn-lox-ethanol-combustor/1kn-lox-ethanol-combustor-gallery-03.png",
      "/images/1kn-lox-ethanol-combustor/1kn-lox-ethanol-combustor-gallery-04.jpg",
      "/images/1kn-lox-ethanol-combustor/1kn-lox-ethanol-combustor-gallery-05.jpg",
    ],
    captions: [],
    descriptionLines: [
      "I started this independent project to study design for additive manufacturing (DfAM) and prepare for a regenerative cooling demonstration. I designed the combustor, used RPA for the cooling analysis and completed the first print.",
      "",
      "I plan to commission the injector next, then assemble and test the combustor if conditions permit.",
    ],
    links: [{}],
  }),
  buildProject({
    id: "alpm",
    slug: "alpm",
    models: [{
      src: "/models/alpm/alpm-v2-mounted.glb",
      poster: "/images/alpm/alpm-model.png",
    }],
    team: "AJOURO",
    videos: [{ youtube: "sANYDEiWyMU", title: "Static fire" }],
    group: "solid",
    specs: {
      "Motor class": "I296",
      Propellant: "KNSB",
      Diameter: "58 mm",
      Height: "200 mm",
      "Burn time": "1.98 s",
      Thrust: "235 N",
      "Total impulse": "464 N·s",
      "Specific impulse": "117 s",
      "Propellant mass": "0.40 kg",
      "Total mass": "< 1.05 kg",
      "Propellant mass fraction": "> 38 %",
      ...ajouroMotorSpecs,
    },
    summary:
      "AJOURO's Advanced Lightweight Propulsion Module completed two static fires and a successful flight.",
    stage: "Flight Proven",
    title: "ALPM",
    subtitle: "Advanced Lightweight Propulsion Module",
    role: "Propulsion system development",
    year: "2026",
    images: [
      "/images/alpm/alpm-static-fire-01.png",
      "/images/alpm/alpm-static-fire-02.png",
      "/images/alpm/alpm-test-setup.jpg",
      "/images/alpm/alpm-hardware.jpg",
      "/images/alpm/alpm-components.jpg",
      "/images/alpm/alpm-model.png",
      "/images/alpm/alpm-section-view.png",
    ],
    captions: [
      "First static fire",
      "ALPM during the second static fire",
      "Test setup",
      "ALPM hardware",
      "Components before assembly",
      "ALPM model",
      "Section view",
    ],
    plots: [
      { test: "Static fire 01", label: "Thrust", src: "/images/alpm/alpm-static-fire-01-thrust.svg" },
      { test: "Static fire 01", label: "Pressure", src: "/images/alpm/alpm-static-fire-01-pressure.svg" },
      { test: "Static fire 02", label: "Thrust", src: "/optimized/plots/alpm/alpm-static-fire-02-thrust.svg" },
      { test: "Static fire 02", label: "Pressure", src: "/optimized/plots/alpm/alpm-static-fire-02-pressure.svg" },
      { test: "Static fire 02", label: "Impulse", src: "/optimized/plots/alpm/alpm-static-fire-02-impulse.svg" },
    ],
    descriptionLines: [
      "AJOURO developed the Advanced Lightweight Propulsion Module (ALPM), an I-class KNSB solid rocket motor, for AJR-3. The team optimized the thrust curve for AJR-3 and used a single-segment grain for reliability.",
      "",
      "The design allows for future weight reductions, including a switch to a graphite nozzle. The team is also considering a larger version.",
    ],
    links: [
      {
        name: "Static fire",
        url: "https://youtu.be/sANYDEiWyMU",
      },
      {
        name: "Static fire clip",
        url: "https://youtube.com/shorts/KJjxfVHjYFI?si=4lynV5uoDOcOfHM7",
      },
      {
        name: "ALPM clip",
        url: "https://www.instagram.com/reel/DghSuvATtLN/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      },
    ],
  }),
  buildProject({
    id: "ajr3",
    slug: "ajr-3",
    motorId: "alpm",
    title: "AJR-3",
    group: "flight",
    team: "AJOURO",
    subtitle: "AJOURO’s Lightweight 800 m-Class Sounding Rocket",
    year: "2026",
    stage: "Flight Proven",
    role: "Propulsion module development, airframe and structural design advice, and project direction",
    summary:
      "AJOURO launched and recovered the ALPM-powered AJR-3 at NURA 2026. The team designed a lighter vehicle for the competition's raised altitude limit.",
    specs: {
      "Vehicle class": "800 m sounding rocket",
      "Flight event": "NURA 2026",
      "Reported altitude": null,
      "Recovery outcome": "Recovered",
      "Outer diameter": "70 mm",
      Airframe: "Polycarbonate",
    },
    images: [
      "/images/ajr-3/ajr-3-launch-pad.jpg",
      "/images/ajr-3/ajr-3-airframe.jpg",
      "/images/ajr-3/ajr-3-field-team.jpg",
      "/images/ajr-3/ajr-3-preparation.jpg",
      "/images/ajr-3/ajr-3-recovery.jpg",
      "/images/ajr-3/ajr-3-after-flight.jpg",
    ],
    captions: [
      "AJR-3 on the launch rail",
      "AJR-3 at the NURA launch site",
      "AJOURO team on the field",
      "Flight preparations",
      "Recovery in the field",
      "Recovered airframe",
    ],
    videos: [
      { file: "ajr-3/ajr-3-launch", title: "Launch · Rail camera" },
      { file: "ajr-3/ajr-3-flight", title: "Flight · Field camera" },
    ],
    descriptionLines: [
      "To reach NURA’s higher target altitude with the same propellant mass, the team set out to minimize the airframe diameter and reduce the vehicle’s mass. AJR-3 used a 70 mm polycarbonate airframe. The team also reduced the mass of the avionics and propulsion system.",
      "",
      "I developed the propulsion module, advised the team on the airframe and structural design, and helped set the overall direction of the project.",
    ],
    links: [
      {
        name: "AJR-3 post",
        url: "https://www.instagram.com/p/DbxRfbVj_hL/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
      },
    ],
  }),
  buildProject({
    id: "ajr3k",
    slug: "ajr-3k",
    title: "AJR-3K",
    subtitle: "3 kN Regeneratively Cooled LOX/IPA Engine",
    group: "liquid",
    team: "AJOURO",
    year: "2026–2027",
    stage: "Preliminary design (PDR v0.91)",
    role: "Project manager and combustor designer",
    summary: "AJOURO is developing AJR-3K for Race 2 Space Korea. The pressure-fed LOX/IPA engine is designed to sustain at least 3 kN of thrust at sea level for 10 seconds.",
    descriptionLines: [
      "AJR-3K is AJOURO’s pressure-fed liquid rocket engine for Race 2 Space Korea. I lead the project and design the combustor. We aim to sustain at least 3.00 kN of thrust at sea level for 10 seconds.",
      "",
      "The engine uses liquid oxygen (LOX) and isopropyl alcohol (IPA). All the IPA flows through 45 channels from the nozzle end to the injector, cooling the nozzle and chamber along the way. In R07B, we moved the channels closer to the inner wall near the injector flange.",
      "",
      "At a chamber pressure of 20.00 bar(a), Rocket Propulsion Analysis (RPA) predicts 3.098 kN of thrust. The engine has yet to undergo hot-fire testing. We still need to verify wall temperatures, stresses and sealing over the full 10-second burn.",
    ],
    specs: {
      Type: "Pressure-fed engine",
      Propellants: "LOX/IPA",
      "Sea-level thrust target": "≥ 3.00 kN",
      "Rated burn time": "10 s",
      "Chamber pressure": "20.00 bar(a)",
      "O/F ratio": "1.50",
      "LOX mass flow": "0.8036 kg/s",
      "IPA mass flow": "0.5357 kg/s",
      "LOX injector inlet pressure": "22.34 bar(g)",
      "IPA injector inlet pressure": "23.00 bar(g)",
      "Cooling method": "Regenerative (IPA)",
      "Cooling channels": "45",
      Injector: "20 unlike doublets",
      Igniter: "AEL ASI",
      Material: "IN718",
      "Chamber fabrication": "LPBF (planned)",
    },
    images: ajr3kGallery.images,
    captions: ajr3kGallery.captions,
    imageAlts: ajr3kGallery.alt,
    models: [{
      name: "R07B",
      src: "/models/ajr-3k/ajr-3k-r07b.glb",
      poster: ajr3kGallery.images[0],
      target: "0.057m -0.044m 0m",
      orbit: "27deg 75deg 87%",
    }],
  }),
];

export const projectsById = Object.fromEntries(projects.map((project) => [project.id, project]));

export const projectsBySlug = new Map(projects.map((project) => [project.slug, project]));

export function relatedProjects(project) {
  return projects.filter(
    (entry) =>
      entry.id !== project.id &&
      (entry.id === project.motorId ||
        entry.motorId === project.id ||
        project.relatedIds.includes(entry.id) ||
        entry.relatedIds.includes(project.id)),
  );
}
