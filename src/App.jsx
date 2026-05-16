import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Domain from "./pages/Domain";
import Hoisting from "./pages/Hoisting";
import Auth from "./pages/Auth";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
const App = () => {
  const location = useLocation();
  const hideHeaderFooter = ["/auth"].includes(location.pathname);
  return (
    <>
      <div>
        {!hideHeaderFooter && <Navbar />}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hosting" element={<Hoisting />} />
          <Route path="/domain" element={<Domain />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>

        {!hideHeaderFooter && <Footer />}
      </div>
    </>
  );
};

export default App;
