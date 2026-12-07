import { useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";

const subscribe = () => () => {};

// Static pages represent the canonical URL. Apply archive filters after hydration.
export default function useProjectParams() {
  const { search } = useLocation();
  const query = useSyncExternalStore(subscribe, () => search, () => "");
  return new URLSearchParams(query);
}
