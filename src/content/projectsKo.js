import ajr3kGallery from "./ajr-3k-gallery.json";

const flight = {
  team: "아주로(AJOURO)",
  stage: "비행 검증 완료",
  role: "추진기관 개발 및 기체 시스템 자문",
};

const descriptions = {
  pallas_mini: {
    team: "아주로(AJOURO)",
    summary: "아주로가 처음 제작한 고체 로켓 모터입니다. 지상연소시험 5회와 비행 2회로 검증했습니다.",
    stage: "비행 검증 완료",
    role: "추진기관 개발",
    description: [
      "Pallas Mini는 아주로가 처음 제작한 I급 KNSB 고체 모터입니다. 중립형 추력 특성을 위해 4세그먼트 BATES 그레인을 적용했습니다.",
      "설계치 대비 92% 이상의 효율을 달성했으며, AJR-1과 AJR-2에 탑재해 비행 검증을 마쳤습니다.",
    ].join("\n\n"),
  },
  ajr1: {
    ...flight,
    summary: "아주로가 처음 제작한 300 m급 사운딩 로켓으로, NURA 2024에서 발사와 회수에 성공했습니다.",
    description:
      "AJR-1은 아주로가 처음 제작한 300 m급 사운딩 로켓입니다. 항공전자 장치로 Pixhawk를 사용했고, 회수계에는 서보 구동식 페어링을 적용했습니다. NURA 2024에서 발사와 회수에 모두 성공했습니다.",
  },
  helios03: {
    team: "VF Space",
    summary: "Helios 0.3은 VF Space의 3 kN급 LOX/Kerosene 로켓 엔진입니다. 재생냉각 연소기 설계를 맡았습니다.",
    stage: "연소기 모델 제작 완료",
    role: "연소기 설계 및 제작사 협의",
    description: [
      "Helios 0.3은 VF Space의 3 kN급 LOX/Kerosene 로켓 엔진입니다. 저는 재생냉각 연소기 설계를 맡아 3D 프린팅 업체와 제작 과정을 직접 협의했습니다.",
      "연소기 모델은 STS316L 스테인리스강을 사용해 PBF 방식으로 제작했습니다.",
    ].join("\n\n"),
  },
  asi: {
    summary: "Helios 0.3용 가스–가스 스파크 점화기로, 지상시험을 마쳤습니다.",
    stage: "지상시험 완료",
    role: "프로젝트 총괄",
    description: [
      "3 kN급 LOX/Kerosene 로켓 엔진 Helios 0.3에 사용할 메탄 토치 점화기 개발을 총괄했습니다. GOX/GCH4를 사용하는 증강 스파크 점화기(ASI)입니다.",
      "가공 기간을 줄이고 설계 변경을 빠르게 반영하기 위해 빌릿 일체 가공 방식을 채택했습니다. 지상시험은 점화기 단독으로 진행했습니다.",
    ].join("\n\n"),
  },
  ajr2: {
    ...flight,
    summary: "아주로가 NURA 2025에서 발사하고 회수한 400 m급 사운딩 로켓입니다.",
    description: [
      "기체 중량을 줄이고 현장 운용을 간소화하기 위해 AJR-1을 개량했습니다. 동체는 기존 PVC 관에서 지관으로 변경하고, 회수계에는 서보 구동식 페어링을 그대로 적용했습니다.",
      "AJR-2도 AJR-1과 마찬가지로 발사와 회수에 모두 성공했습니다.",
    ].join("\n\n"),
  },
  vulcan_200: {
    summary: "공칭 추력 200 N의 가스–가스 엔진입니다. 팀장을 맡아 엔진 제작과 지상시험을 총괄했습니다.",
    stage: "완료",
    role: "프로젝트 총괄 및 연소기 설계",
    description: [
      "Vulcan-200은 [redacted] 적층제조팀 임원의 지원 제안으로 시작한 개인 프로젝트입니다. 설계 과정에서 전문가에게 DfAM 자문을 받았고, IN718 연소기를 PBF 방식으로 제작했습니다.",
      "전자·제어와 추진제 공급계 담당자가 합류한 뒤 팀장으로서 제작과 지상시험을 총괄했습니다. 연소기와 단일 인젝터 시험장치를 설계하고 공급계 설계를 검토했으며, 업무 분담과 일정 관리도 맡았습니다.",
      "설계 변경, 부품 시험, 시스템 조립과 운용에 참여했습니다. 직접 작성한 히트싱크 연소기용 열해석 도구는 지상시험 결과를 토대로 검토했습니다.",
    ].join("\n\n"),
  },
  pallas_l1000e: {
    summary: "개인 프로젝트로 개발 중인 1 kN급 LOX/Ethanol 재생냉각 연소기입니다. 연소기 1차 출력을 마쳤습니다.",
    stage: "개발 중",
    role: "연소기 개발 및 열해석",
    description: [
      "DfAM을 익히고 재생냉각 실증을 준비하기 위해 시작한 개인 프로젝트입니다. 연소기를 직접 설계하고 RPA로 냉각 해석을 진행했으며, 연소기 1차 출력을 마쳤습니다.",
      "인젝터 제작을 의뢰한 뒤 여건이 갖춰지면 조립과 시험을 진행할 계획입니다.",
    ].join("\n\n"),
  },
  alpm: {
    team: "아주로(AJOURO)",
    summary: "아주로의 경량 추진 모듈 ALPM은 두 차례의 지상연소시험을 거쳐 비행에 성공했습니다.",
    stage: "비행 검증 완료",
    role: "추진기관 개발",
    description: [
      "ALPM(Advanced Lightweight Propulsion Module)은 아주로가 AJR-3용으로 개발한 I급 KNSB 고체 모터입니다. AJR-3에 맞춰 추력 곡선을 최적화하고 신뢰성이 높은 단일 세그먼트 그레인을 적용했습니다.",
      "향후 흑연 노즐 적용 등으로 중량을 더 줄일 수 있도록 설계했으며, 모터 대형화도 염두에 두고 있습니다.",
    ].join("\n\n"),
  },
  ajr3: {
    ...flight,
    summary: "아주로는 NURA 2026에서 ALPM을 탑재한 AJR-3의 발사와 회수에 성공했습니다. 대회 고도 제한이 높아져 기체를 더 가볍게 설계했습니다.",
    role: "추진 모듈 개발, 동체 및 구조 설계 자문, 프로젝트 방향 설정",
    description: [
      "NURA 대회에서 이전과 같은 추진제 질량으로 더 높은 고도에 도달하기 위해 기체 직경 최소화와 경량화를 목표로 설계했습니다. 직경 70 mm급 폴리카보네이트 동체를 사용하고 항공전자 장치와 추진기관의 중량을 줄였습니다.",
      "저는 추진 모듈 개발과 동체 및 구조 설계 자문을 맡았고, 프로젝트 방향 설정에도 참여했습니다.",
    ].join("\n\n"),
  },
  ajr3k: {
    team: "아주로(AJOURO)",
    summary: "아주로가 Race 2 Space Korea에 참가하기 위해 개발 중인 3 kN급 LOX/IPA 재생냉각 액체로켓 엔진입니다. 해면에서 10초간 3 kN 이상의 추력을 유지하는 것이 목표입니다.",
    stage: "예비설계 (PDR v0.91)",
    role: "프로젝트 총괄 및 연소기 설계",
    description: [
      "AJR-3K는 아주로가 Race 2 Space Korea에 참가하기 위해 개발 중인 압송식 액체로켓 엔진입니다. 저는 프로젝트를 총괄하며 연소기 설계를 맡고 있습니다. 목표는 해면에서 10초간 3.00 kN 이상의 추력을 유지하는 것입니다.",
      "추진제는 액체산소(LOX)와 이소프로필알코올(IPA)입니다. 연료인 IPA 전량이 노즐 출구 쪽에서 인젝터까지 45개 채널을 따라 흐르며 노즐과 연소실을 냉각합니다. R07B에서는 인젝터 플랜지 부근의 냉각채널을 연소실 내벽 쪽으로 옮겼습니다.",
      "연소실 압력 20.00 bar(a)에서 Rocket Propulsion Analysis(RPA)로 예측한 추력은 3.098 kN입니다. 아직 연소시험 전이며, 10초 동안 벽온도와 응력이 허용 범위에 드는지, 접합부의 밀봉이 유지되는지 검증해야 합니다.",
    ].join("\n\n"),
    captions: ajr3kGallery.captionsKo,
    imageAlts: ajr3kGallery.altKo,
  },
};

const terms = new Map(Object.entries({
  "Motor class": "모터 등급",
  Propellant: "추진제",
  Propellants: "추진제",
  "Total mass": "총질량",
  "Propellant mass fraction": "추진제 질량비",
  "Vehicle class": "기체 등급",
  "Flight event": "참가 대회",
  "Reported altitude": "도달 고도",
  "Recovery outcome": "회수 결과",
  Avionics: "항공전자 장치",
  Type: "종류",
  Thrust: "추력",
  "Design Thrust": "설계 추력",
  "Chamber pressure": "챔버 내압",
  "O/F ratio": "혼합비(O/F)",
  "Cooling method": "냉각 방식",
  Manufacturing: "제작 방식",
  Application: "적용 대상",
  Construction: "제작 형태",
  "Test record": "시험 기록",
  Injector: "인젝터",
  Material: "소재",
  Diameter: "지름",
  Height: "높이",
  "Burn time": "연소 시간",
  "Total impulse": "총역적",
  "Specific impulse": "비추력",
  "Propellant mass": "추진제 질량",
  Casing: "케이싱",
  "Forward closure": "전방 마개",
  "Pressure port (ground test model)": "압력 측정 포트(지상시험 모델)",
  '1/8" NPT · Forward closure': '1/8" NPT · 전방 마개',
  Nozzle: "노즐",
  "Outer diameter": "외경",
  Airframe: "동체",
  "300 m sounding rocket": "300 m급 사운딩 로켓",
  "400 m sounding rocket": "400 m급 사운딩 로켓",
  "800 m sounding rocket": "800 m급 사운딩 로켓",
  Recovered: "회수 성공",
  Combustor: "연소기",
  Engine: "엔진",
  "Powder bed fusion": "PBF 방식",
  "Additive manufacturing": "적층제조",
  "Augmented spark ignitor": "증강 스파크 점화기",
  "One-piece, billet-machined": "빌릿 일체 가공",
  "Ground test": "지상시험",
  "Unlike-doublet impinging injector": "이종 충돌형 인젝터",
  "Pressure-fed engine": "압송식 엔진",
  "Sea-level thrust target": "목표 해면 추력",
  "Rated burn time": "정격 연소 시간",
  "LOX mass flow": "LOX 질량유량",
  "IPA mass flow": "IPA 질량유량",
  "LOX injector inlet pressure": "LOX 인젝터 입구 압력",
  "IPA injector inlet pressure": "IPA 인젝터 입구 압력",
  "Regenerative (IPA)": "IPA 재생냉각",
  "Cooling channels": "냉각채널 수",
  "20 unlike doublets": "이종 충돌형 20쌍",
  Igniter: "점화기",
  "Chamber fabrication": "연소기 본체 제작 방식",
  "LPBF (planned)": "LPBF (예정)",
  Polycarbonate: "폴리카보네이트",
}));

const media = new Map(Object.entries({
  "Static fire": "지상연소시험",
  "Static fire clip": "지상연소시험 짧은 영상",
  "Pallas Mini clip": "Pallas Mini 짧은 영상",
  "Flight video": "비행 영상",
  "Flight clip": "짧은 비행 영상",
  "AJOURO bronze award (4th place)": "아주로 동상 수상(4위)",
  "Ground test": "지상시험",
  "Top view of the engine after the static fire, showing two welded thermocouples": "지상연소시험 후 엔진 상부(열전대 2개 용접)",
  "Engine and test stand": "엔진과 시험대",
  "Top view of the test stand": "시험대 상부",
  "Frame components in the workshop": "작업실의 프레임 부품",
  "Assembly in the workshop": "작업실에서 조립 중인 시험대",
  "Control electronics on the workbench": "작업대 위의 전자 제어 장치",
  "Camera equipment in the lab": "실험실 촬영 장비",
  "Preparing for the outdoor test": "야외 시험 준비",
  "Vulcan-200 at the test site": "Vulcan-200 야외 시험 현장",
  "Unlike-doublet impinging injectors (nominal design on the left, film cooling design on the right)": "이종 충돌형 인젝터(왼쪽 기본형, 오른쪽 막냉각형)",
  "3D CAD model of the engine": "엔진 3D CAD 모델",
  "Cross section of the engine CAD model": "엔진 3D CAD 단면도",
  "Project overview": "프로젝트 소개",
  "Vulcan-200 clip": "Vulcan-200 짧은 영상",
  "ALPM clip": "ALPM 짧은 영상",
  "AJR-3 post": "AJR-3 게시물",
  "First static fire": "1차 지상연소시험",
  "ALPM during the second static fire": "2차 지상연소시험 중인 ALPM",
  "Test setup": "시험 장치",
  "ALPM hardware": "ALPM 실물",
  "Components before assembly": "조립 전 부품",
  "ALPM model": "ALPM 모델",
  "Section view": "단면도",
  "Static fire 01": "1차 지상연소시험",
  "Static fire 02": "2차 지상연소시험",
  Thrust: "추력",
  Pressure: "압력",
  Impulse: "역적",
  "All hot-fire attempts": "전체 연소시험 영상",
  "Second static fire": "2차 지상연소시험",
  "AJR-3 on the launch rail": "발사 레일에 거치한 AJR-3",
  "AJR-3 at the NURA launch site": "NURA 발사장의 AJR-3",
  "AJOURO team on the field": "발사장의 아주로 팀원들",
  "Flight preparations": "비행 준비",
  "Recovery in the field": "기체 회수 현장",
  "Recovered airframe": "회수한 기체",
  "Launch · Rail camera": "발사 · 레일 카메라",
  "Flight · Field camera": "비행 · 지상 카메라",
}));

function translateRows(rows) {
  return Object.fromEntries(Object.entries(rows).map(([key, value]) => [
    terms.get(key) ?? key,
    terms.get(value) ?? (typeof value === "string" ? value.replace(/^Approx\. /, "약 ") : value),
  ]));
}

const translateMedia = (text) => media.get(text) ?? text;

export function localizeProject(project) {
  if (!project) return project;
  const links = project.links.map((link) => ({ ...link, name: translateMedia(link.name) }));
  if (!Object.hasOwn(descriptions, project.id)) return { ...project, links };
  const plots = project.plots.map((plot) => ({
    ...plot,
    test: translateMedia(plot.test),
    label: translateMedia(plot.label),
  }));
  const photoCount = project.images.length - plots.length;
  return {
    ...project,
    specs: translateRows(project.specs),
    plots,
    captions: [
      ...project.captions.slice(0, photoCount).map(translateMedia),
      ...plots.map((plot) => `${plot.test} · ${plot.label}`),
    ],
    videos: project.videos.map((video) => ({ ...video, title: translateMedia(video.title) })),
    links,
    ...descriptions[project.id],
  };
}
