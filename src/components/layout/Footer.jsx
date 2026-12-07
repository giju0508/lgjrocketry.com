import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer className="wrap row">
      <Brand />
      <span>&copy; {new Date().getFullYear()} LGJ Rocketry</span>
      <Link to="/projects">
        All projects <FiArrowRight />
      </Link>
    </footer>
  );
}
