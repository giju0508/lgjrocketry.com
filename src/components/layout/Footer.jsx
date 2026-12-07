import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import Brand from "./Brand";
import { useKorean } from "../../lib/locale";

export default function Footer() {
  const ko = useKorean();
  return (
    <footer className="wrap row">
      <Brand />
      <span>&copy; {new Date().getFullYear()} LGJ Rocketry</span>
      <Link to="/projects">
        {ko ? "전체 프로젝트" : "All projects"} <FiArrowRight />
      </Link>
    </footer>
  );
}
