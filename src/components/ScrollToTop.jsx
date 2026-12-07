import { useEffect } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { selectedGroup } from "../lib/projectCategories";

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const group = selectedGroup(params);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, group]);

  return null;
}
