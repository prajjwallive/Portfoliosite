import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Core from "./pages/Core";
import Lab from "./pages/Lab";
import Stage from "./pages/Stage";
import ContactPage from "./pages/ContactPage";
import Footer from "./components/Footer";

// Liquid transitions wrapper
const PageWrapper = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Core /></PageWrapper>} />
        <Route path="/lab" element={<PageWrapper><Lab /></PageWrapper>} />
        <Route path="/stage" element={<PageWrapper><Stage /></PageWrapper>} />
        <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ paddingTop: "6rem", paddingBottom: "3rem", minHeight: "calc(100vh - 72px)" }}>
        <AnimatedRoutes />
      </main>
      <Footer />
    </BrowserRouter>
  );
}
