export const groups = {
  all: "All Projects",
  propulsion: "All Propulsion",
  liquid: "Liquid Engine",
  solid: "Solid Motor",
  ignitor: "Ignitor",
  flight: "Flight Vehicles",
  other: "Other",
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

export function filterSearch(group, index = false) {
  const params = new URLSearchParams();
  if (group !== "all") params.set("field", group);
  if (index) params.set("view", "index");
  return params.size ? "?" + params : "";
}

export function archive(group, index) {
  return "/projects" + filterSearch(group, index);
}
