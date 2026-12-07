const flight = {
  team: "아주로 (AJOURO)",
  stage: "비행 검증 완료",
  role: "추진 시스템 개발 및 기체 시스템 자문",
};

const descriptions = {
  pallas_mini: {
    category: "I급 KNSB 모터",
    team: "아주로 (AJOURO)",
    summary: "아주로가 처음 제작한 고체 모터로, 지상 연소 시험 5회와 비행 2회로 검증했습니다.",
    stage: "비행 검증 완료",
    role: "추진 시스템 개발",
    description: [
      "Pallas-Mini는 아주로가 처음 제작한 고체 모터입니다. 경량화에 중점을 두고 중립형 추력을 구현하기 위해 4세그먼트 BATES 형상을 적용했습니다. 추력 효율은 92%를 넘었습니다.",
      "지상 연소 시험을 5회 진행했고, AJR-1과 AJR-2에 각각 한 차례씩 탑재해 총 2회의 비행으로 검증했습니다.",
    ].join("\n\n"),
  },
  ajr1: {
    ...flight,
    category: "NURA 2024 출전 400 m급 사운딩 로켓",
    summary: "아주로가 NURA 2024에서 발사하고 회수한 사운딩 로켓입니다.",
    description:
      "아주로는 NURA 2024에서 AJR-1의 비행과 회수에 성공했습니다. 회수 시스템에는 서보로 작동하는 페어링을 사용했습니다.",
  },
  helios03: {
    team: "VFSpace",
    category: "3 kN급 LOX/Kerosene 재생 냉각 연소기",
    summary: "VFSpace의 3 kN급 LOX/Kerosene 연소기 설계를 바탕으로 스테인리스강 전시용 모델을 제작했습니다.",
    stage: "전시용 모델 제작 완료",
    role: "연소기 설계 및 제작 업체 협의",
    description: [
      "VFSpace에서 재생 냉각 연소기 Helios 0.3의 설계를 맡았습니다. 프로젝트 전반에 걸쳐 3D 프린팅 업체와 직접 협의했습니다.",
      "당시에는 추진제 공급 시스템과 시험 설비가 없어 분말 베드 융합 방식의 제작 경험을 쌓기 위해 스테인리스강으로 전시용 모델을 먼저 만들었습니다. 사진에 보이는 연소기가 이 모델입니다. Helios 0.3에 사용할 Methane Torch Ignitor는 별도 프로젝트로 진행했습니다.",
    ].join("\n\n"),
  },
  asi: {
    category: "Helios 0.3용 메탄 토치 점화기",
    summary: "Helios 0.3용으로 개발하고 지상 시험을 마친 가스–가스 스파크 점화기입니다.",
    stage: "지상 시험 완료",
    role: "프로젝트 총괄",
    description: "가공에 걸리는 시간을 줄여 설계 변경 사항을 더 빠르게 반영하는 것이 목표였습니다.",
  },
  ajr2: {
    ...flight,
    category: "NURA 2025 출전 400 m급 사운딩 로켓",
    summary: "아주로가 AJR-1을 개선해 NURA 2025에서 발사하고 회수한 사운딩 로켓입니다.",
    description:
      "AJR-2에서는 기체 무게를 줄이고 현장에서 더 편하게 운용할 수 있도록 하는 데 집중했습니다. 회수 시스템은 AJR-1과 마찬가지로 서보로 작동하는 페어링을 사용했습니다.",
  },
  vulcan_200: {
    category: "GOX/GCH4 엔진",
    summary: "공칭 추력 200 N의 가스–가스 엔진 Vulcan-200 프로젝트에서 팀장을 맡아 제작과 지상 시험을 이끌었습니다.",
    stage: "완료",
    role: "프로젝트 총괄 및 연소기 설계",
    description: [
      "[redacted]의 적층 제조팀 임원 한 분이 먼저 연락해 도움을 제안해 주신 것을 계기로 Vulcan-200을 개인 프로젝트로 시작했습니다. 분말 베드 융합 방식으로 IN718 연소기를 출력했고, 그 과정에서 전문가들의 피드백을 받으며 적층 제조를 고려한 설계(DfAM)를 더 깊이 이해하게 됐습니다.",
      "프로젝트 규모가 커지면서 전자 장치와 제어, 추진제 공급 시스템을 맡을 팀원들이 합류했고 자문위원들도 검토에 참여했습니다. 저는 연소기와 단일 인젝터 시험 장치를 설계하고 공급 시스템을 검토했습니다. 팀원들의 역할을 나누고 일정도 관리했습니다.",
      "설계 수정과 부품 시험부터 전체 시스템 조립과 운용까지 함께했습니다. 지상 시험을 통해 히트싱크 방식의 연소기를 위해 직접 작성한 열 해석 도구도 검증해 볼 수 있었습니다.",
    ].join("\n\n"),
  },
  pallas_l1000e: {
    category: "1 kN급 LOX/Ethanol 연소기",
    summary: "LOX/Ethanol 재생 냉각 연소기를 개발하는 개인 프로젝트로, 첫 출력을 마쳤습니다.",
    stage: "개발 중",
    role: "연소기 개발 및 열 해석",
    description: [
      "적층 제조를 고려한 설계를 더 깊이 공부하고 재생 냉각 실증을 준비하기 위해 시작한 프로젝트입니다. 연소기 설계 전반을 맡았고 RPA로 냉각 해석을 진행했습니다.",
      "갤러리에서 CAD 모델과 실제 출력한 연소기를 함께 볼 수 있습니다. 다음으로는 인젝터 제작을 의뢰하고, 여건이 되면 조립 후 시험까지 진행할 계획입니다.",
    ].join("\n\n"),
  },
  alpm: {
    team: "아주로 (AJOURO)",
    category: "고성능 경량 추진 모듈",
    summary: "아주로의 경량 추진 모듈 ALPM은 두 차례의 지상 연소 시험을 거쳐 비행에 성공했습니다.",
    stage: "비행 검증 완료",
    role: "추진 시스템 개발",
    description: [
      "ALPM은 Pallas-Mini에서 출발한 프로젝트입니다. 아주로는 NURA 2026을 준비하면서 경량화한 AJR-3 기체에 맞춰 ALPM의 추력 곡선을 최적화했습니다.",
      "향후 흑연(Graphite) 노즐을 적용해 무게를 줄이고 더 큰 규모의 모터로 확장할 계획입니다.",
    ].join("\n\n"),
  },
  ajr3: {
    ...flight,
    category: "사운딩 로켓",
    summary: "아주로는 NURA 2026에서 ALPM을 탑재한 AJR-3의 발사와 회수에 성공했습니다. 대회의 고도 제한이 높아지면서 기체를 더 가볍게 설계했습니다.",
    role: "추진 모듈 개발, 동체 및 구조 설계 자문, 프로젝트 방향 설정",
    description: [
      "NURA 2026에서는 고체 추진제 허용량이 400 g으로 유지된 가운데 고도 제한이 높아졌습니다. 팀은 지름 70 mm의 폴리카보네이트 동체를 채택하고 항공전자 장치와 추진 모듈의 무게를 줄이는 데 집중했습니다.",
      "저는 추진 모듈을 개발하고 동체와 구조 설계에 관해 팀원들에게 조언했습니다. 프로젝트의 전반적인 방향을 정하는 데도 참여했습니다.",
    ].join("\n\n"),
  },
};

const terms = new Map(Object.entries({
  "Motor class": "모터 등급",
  Propellant: "추진제",
  Propellants: "추진제",
  "Total mass": "총질량",
  "Propellant mass fraction": "추진제 질량비",
  "Specific impulse (sea level)": "비추력(해수면)",
  "Vehicle class": "기체 등급",
  "Flight event": "참가 대회",
  "Reported altitude": "도달 고도",
  "Recovery outcome": "회수 결과",
  Avionics: "항공전자 장치",
  Type: "종류",
  "Thrust class": "추력 등급",
  "Nominal thrust": "공칭 추력",
  "Design thrust": "설계 추력",
  Manufacturing: "제작 방식",
  "Display model": "전시용 모델",
  "Development model": "개발용 모델",
  Application: "적용 대상",
  Construction: "제작 형태",
  "Test record": "시험 기록",
  Injector: "인젝터",
  Material: "소재",
  Diameter: "지름",
  Height: "높이",
  "Burn time": "연소 시간",
  "Burn duration": "연소 시간",
  "Peak thrust (filtered)": "최대 추력(필터 적용)",
  "Average thrust": "평균 추력",
  "Total impulse": "총역적",
  "Specific impulse": "비추력",
  "Propellant mass": "추진제 질량",
  Casing: "케이싱",
  "Forward closure": "전방 마개",
  "Pressure port (ground test model)": "압력 측정 포트(지상 시험 모델)",
  '1/8" NPT · Forward closure': '1/8" NPT · 전방 마개',
  "Logged pressure unit": "데이터 로거 압력 단위",
  Nozzle: "노즐",
  "Outer diameter": "외경",
  Airframe: "동체",
  "Propellant mass limit": "추진제 질량 제한",
  "400 m sounding rocket": "400 m급 사운딩 로켓",
  "Sounding rocket": "사운딩 로켓",
  Recovered: "회수 성공",
  Combustor: "연소기",
  Engine: "엔진",
  "Powder bed fusion": "분말 베드 융합",
  "Additive manufacturing": "적층 제조",
  "Augmented spark ignitor": "증강 스파크 점화기",
  "One-piece, billet-machined": "빌릿 일체 가공",
  "Ground test": "지상 시험",
  "Unlike-doublet impinging injector": "이종 충돌형 인젝터",
  Polycarbonate: "폴리카보네이트",
}));

const media = new Map(Object.entries({
  "Static fire": "지상 연소 시험",
  "Test flight": "시험 비행",
  "Pallas-Mini clip": "Pallas-Mini 짧은 영상",
  "Flight video": "비행 영상",
  "Flight clip": "짧은 비행 영상",
  "AJOURO bronze award (4th place)": "아주로 동상 수상(4등)",
  "Ground test": "지상 시험",
  "Static Fire": "지상 연소 시험",
  "Engine Top view after Static Fire ( with 2 welded TC )": "지상 연소 시험 후 엔진 상부와 용접된 열전대 2개",
  "Engine & Test Stand view": "엔진과 시험대",
  "Test Stand Top view": "시험대 상부",
  "Frame components in the workshop": "작업실에서 준비한 프레임 부품",
  "Assembly in the workshop": "작업실에서 조립 중인 시험대",
  "Control electronics on the workbench": "작업대 위의 전자 제어 장치",
  "Camera equipment in the lab": "실험실에 배치한 촬영 장비",
  "Preparing for the outdoor test": "야외 시험 준비",
  "Vulcan-200 at the test site": "Vulcan-200 야외 시험 현장",
  "Unlike-Doublet Impinging Injector ( Left: Nominal Type, Right: Film Cooling Type )": "이종 충돌형 인젝터(왼쪽은 기본형, 오른쪽은 막 냉각형)",
  "Engine 3D CAD": "엔진 3D CAD 모델",
  "Engine 3D CAD ( Cross Section view )": "엔진 3D CAD 단면도",
  "Project overview": "프로젝트 소개",
  "Vulcan-200 clip": "Vulcan-200 짧은 영상",
  "ALPM clip": "ALPM 짧은 영상",
  "AJR-3 post": "AJR-3 게시물",
  "First static fire": "1차 지상 연소 시험",
  "ALPM during the second static fire": "2차 지상 연소 시험 중인 ALPM",
  "Test setup": "시험 장치",
  "ALPM hardware": "ALPM 실물",
  "Components before assembly": "조립 전 부품",
  "ALPM model": "ALPM 모델",
  "Section view": "단면도",
  "Static fire 01": "1차 지상 연소 시험",
  "Static fire 02": "2차 지상 연소 시험",
  Thrust: "추력",
  Pressure: "압력",
  "Pressure (bara)": "압력(bara)",
  Impulse: "역적",
  Overview: "종합",
  "ALPM · Second static fire": "ALPM · 2차 지상 연소 시험",
  "Second static fire": "2차 지상 연소 시험",
  "AJR-3 on the launch rail": "발사 레일에 거치한 AJR-3",
  "AJR-3 at the NURA launch site": "NURA 발사장의 AJR-3",
  "AJOURO team on the field": "발사장의 아주로 팀원들",
  "Flight preparations": "비행 준비",
  "Recovery in the field": "현장 회수",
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
    ...descriptions[project.id],
    specs: translateRows(project.specs),
    testRecord: project.testRecord && {
      ...project.testRecord,
      title: translateMedia(project.testRecord.title),
      rows: translateRows(project.testRecord.rows),
    },
    plots,
    captions: [
      ...project.captions.slice(0, photoCount).map(translateMedia),
      ...plots.map((plot) => `${plot.test} · ${plot.label}`),
    ],
    videos: project.videos.map((video) => ({ ...video, title: translateMedia(video.title) })),
    links,
  };
}
