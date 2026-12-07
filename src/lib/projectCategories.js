export const groups = {
  all: "All Projects",
  propulsion: "All Propulsion",
  liquid: "Liquid Propulsion",
  solid: "Solid Motor",
  ignitor: "Ignitor",
  flight: "Flight Vehicles",
  other: "Other",
};

export const groupsKo = {
  all: "전체 프로젝트",
  propulsion: "추진 전체",
  liquid: "액체 추진",
  solid: "고체 모터",
  ignitor: "점화기",
  flight: "비행체",
  other: "기타",
};

export const propulsion = ["liquid", "solid", "ignitor"];

export function selectedGroup(params) {
  const key = params.get("field");
  return Object.hasOwn(groups, key) ? key : "all";
}

export function matchesGroup(project, group) {
  if (group === "all") return true;
  if (group === "propulsion") return propulsion.includes(project.group);
  return project.group === group;
}

export function filterSearch(group, index = false, oldest = false) {
  const params = new URLSearchParams();
  if (group !== "all") params.set("field", group);
  if (index) params.set("view", "index");
  if (oldest) params.set("sort", "oldest");
  return params.size ? "?" + params : "";
}

export function archive(group, index, oldest) {
  return "/projects" + filterSearch(group, index, oldest);
}
