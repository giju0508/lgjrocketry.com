import { useLocation, useMatch } from "react-router-dom";
import { projectsBySlug } from "../../content/projects";
import { selectedGroup } from "../../lib/projectCategories";
import PageMetadata from "../PageMetadata";
import useProjectParams from "../../lib/useProjectParams";
import { useKorean } from "../../lib/locale";
import Footer from "./Footer";
import Navbar from "./Navbar";

const Layout = ({ children, christmas }) => {
  const ko = useKorean();
  const location = useLocation();
  const detail = useMatch("/projects/:slug");
  const project = projectsBySlug.get(detail?.params.slug);
  const params = useProjectParams();
  const group = project
    ? project.group
    : location.pathname === "/projects"
      ? selectedGroup(params)
      : "all";

  return (
    <div className={christmas.enabled ? "site christmas" : "site"}>
      <PageMetadata pathname={location.pathname} group={group} />
      <a className="skip-link" href="#main">
        {ko ? "본문 바로가기" : "Skip to content"}
      </a>
      <Navbar key={location.pathname + location.search} group={group} christmas={christmas} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
