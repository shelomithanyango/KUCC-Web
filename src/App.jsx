import { Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import MainLayout from "./layout/mainlayout"; // Update folder path if inside src/layouts/

import Home from "./pages/home";
import AboutUs from "./pages/about";
import OurCommunity from "./pages/community";
import SpiritualLife from "./pages/spiritual";
import Events from "./pages/events";
import Construction from "./pages/construction";
import Contact from "./pages/contact";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/community" element={<OurCommunity />} />
          <Route path="/spiritual-life" element={<SpiritualLife />} />
          <Route path="/events" element={<Events />} />
          <Route path="/construction" element={<Construction />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </>
  );
}