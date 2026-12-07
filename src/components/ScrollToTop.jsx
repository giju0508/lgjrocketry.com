import { useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { selectedGroup } from "../lib/projectCategories";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const [params] = useSearchParams();
  const group = selectedGroup(params);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, group, hash]);

  return null;
}
