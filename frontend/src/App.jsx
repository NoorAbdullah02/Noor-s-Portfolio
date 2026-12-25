import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";

const Admin = lazy(() => import("./pages/Admin"));
const CvPage = lazy(() => import("./pages/CvPage"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const Research = lazy(() => import("./pages/Research"));
const Certificates = lazy(() => import("./pages/Certificates"));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/cv"
          element={
            <Suspense fallback={null}>
              <CvPage />
            </Suspense>
          }
        />
        <Route
          path="/projects/:slug"
          element={
            <Suspense fallback={null}>
              <CaseStudy />
            </Suspense>
          }
        />
        <Route
          path="/research"
          element={
            <Suspense fallback={null}>
              <Research />
            </Suspense>
          }
        />
        <Route
          path="/certificates"
          element={
            <Suspense fallback={null}>
              <Certificates />
            </Suspense>
          }
        />
        <Route
          path="/admin"
          element={
            <Suspense fallback={null}>
              <Admin />
            </Suspense>
          }
        />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
