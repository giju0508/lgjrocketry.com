import { useLocation, useMatch } from "react-router-dom";
import { projectsBySlug } from "../../content/projects";
import { selectedGroup } from "../../lib/projectCategories";
import { useEffect, useState } from "react";
import PageMetadata from "../PageMetadata";
import useProjectParams from "../../lib/useProjectParams";
import { useKorean } from "../../lib/locale";
import Footer from "./Footer";
import Navbar from "./Navbar";
import SoundtrackPlayer from "../ui/SoundtrackPlayer";

const Layout = ({ children }) => {
  const ko = useKorean();
  const [musicSession, setMusicSession] = useState(0);

  useEffect(() => {
    const keyword = "djhrnyhorse";
    let typedKeys = "";

    const handleKeyDown = (event) => {
      const isEditing =
        event.target instanceof Element &&
        event.target.closest(
          'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]',
        );

      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.isComposing ||
        isEditing
      ) {
        typedKeys = "";
        return;
      }

      if (event.repeat || event.key.length !== 1) {
        return;
      }

      typedKeys = (typedKeys + event.key.toLowerCase()).slice(-keyword.length);

      if (typedKeys === keyword) {
        typedKeys = "";
        setMusicSession((session) => session + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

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
    <div className="site">
      <PageMetadata pathname={location.pathname} group={group} />
      <a className="skip-link" href="#main">
        {ko ? "본문 바로가기" : "Skip to content"}
      </a>
      <Navbar key={location.pathname + location.search} group={group} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />

      {musicSession > 0 && (
        <SoundtrackPlayer key={musicSession} onClose={() => setMusicSession(0)} />
      )}
    </div>
  );
};

export default Layout;
