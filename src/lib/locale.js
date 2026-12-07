import { useHref } from "react-router-dom";

export function isKoreanPath(path) {
  return path === "/ko" || path.startsWith("/ko/");
}

export function localizedPath(path, ko) {
  return ko ? (path === "/" ? "/ko" : "/ko" + path) : path;
}

export function useKorean() {
  return isKoreanPath(useHref("/"));
}
