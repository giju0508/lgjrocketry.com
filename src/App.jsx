import { lazy, Suspense } from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Layout from "./components/layout/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import "./site.css";
import { useKorean } from "./lib/locale";

const Software = lazy(() => import("./pages/Software"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));

export default function App() {
  const ko = useKorean();
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Suspense
          fallback={
            <div className="wrap page" role="status">
              {ko ? "불러오는 중…" : "Loading…"}
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/software" element={<Software />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/demo" element={<Navigate to="/" replace />} />
            <Route
              path="*"
              element={
                <section className="wrap page">
                  <h1>{ko ? "페이지를 찾을 수 없습니다" : "Page not found"}</h1>
                  <Link className="primary" to="/">
                    {ko ? "홈으로" : "Return home"}
                  </Link>
                </section>
              }
            />
          </Routes>
        </Suspense>
      </Layout>
      <Analytics />
    </>
  );
}
