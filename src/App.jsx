 import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import { useState } from "react";
import { Routes, Route } from "react-router-dom";

function App() {
  const [theme, setTheme] = useState("dark");

  return (
    <>
      <Navbar
        theme={theme}
        setTheme={setTheme}
      />

      <Routes>
        <Route path="/" element={<Home theme={theme} />} />

        <Route path="/about" element={<About theme={theme} />} />

        <Route path="/courses" element={<Courses theme={theme} />} />

        <Route path="/contact" element={<Contact theme={theme} />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;