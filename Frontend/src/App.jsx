import React from "react";
import Home from "./page/Home";
import Course from "./page/Course";
import { Route, Routes } from "react-router-dom";
import Layout from "./common/Layout";
import Sinup from "./components/Sinup";
import About from "./page/About";
import Contact from "./page/Contact";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/course" element={<Course />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
          <Route path="/sinup" element={<Sinup/>} />
      </Routes>
    </div>
  );
};

export default App;
