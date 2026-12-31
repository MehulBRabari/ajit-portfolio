import { lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./Components/layout/Layout";
import Home from "./Pages/Home";

const About = lazy(() => import("./Pages/About"));
const Experience = lazy(() => import("./Pages/Experience"));
const Projects = lazy(() => import("./Pages/Projects"));
const ProjectDetail = lazy(() => import("./Pages/ProjectDetail"));
const ContactPage = lazy(() => import("./Pages/ContactPage"));
const NotFound = lazy(() => import("./Pages/NotFound"));

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="experience" element={<Experience />} />
        <Route path="resume" element={<Navigate to="/experience" replace />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
