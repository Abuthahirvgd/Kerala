import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";
import Home from "./pages/Home";
import Ministers from "./pages/Ministers";
import MLAs from "./pages/MLAs";
import Departments from "./pages/Departments";
import Sessions from "./pages/Sessions";
import About from "./pages/About";

// Component to handle page transition triggers via react-router location
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/ministers" element={<Ministers />} />
        <Route path="/mlas" element={<MLAs />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/sessions" element={<Sessions />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-[#f8fafc]">
        <Navbar />
        <main className="grow">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}
