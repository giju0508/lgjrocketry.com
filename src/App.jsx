import { lazy, Suspense } from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Layout from "./components/layout/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import "./site.css";

const Software = lazy(() => import("./pages/Software"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Suspense
          fallback={
            <div className="wrap page" role="status">
              Loading…
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/software" element={<Software />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/demo" element={<Navigate to="/" replace />} />
            <Route
              path="*"
              element={
                <section className="wrap page">
                  <h1>Page not found</h1>
                  <Link className="primary" to="/">
                    Return home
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
