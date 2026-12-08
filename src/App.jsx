import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Layout from "./components/layout/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import NotFound from "./pages/NotFound";
import "./site.css";
import "./christmas.css";
import useChristmas from "./lib/useChristmas";
import { useKorean } from "./lib/locale";

const Software = lazy(() => import("./pages/Software"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));

export default function App() {
  const ko = useKorean();
  const christmas = useChristmas();
  return (
    <>
      <Layout christmas={christmas}>
        <Suspense
          fallback={
            <div className="wrap page" role="status">
              {ko ? "불러오는 중…" : "Loading…"}
            </div>
          }
        >
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home christmas={christmas.enabled} />} />
            <Route path="/software" element={<Software />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/demo" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
      <Analytics />
    </>
  );
}
