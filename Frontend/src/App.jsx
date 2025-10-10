import React from "react";
import Home from "./page/Home";
import Course from "./page/Course";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./common/Layout";
import Sinup from "./components/Sinup";
import About from "./page/About";
import Contact from "./page/Contact";
  import { ToastContainer } from 'react-toastify';
import { useAuth } from "./context/AuthProvider";

const App = () => {

    const [authuser, setAuthuser] = useAuth()
  console.log(authuser)
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/course" element={authuser ? <Course /> : <Navigate to="/sinup"  />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
          <Route path="/sinup" element={<Sinup/>} />
      </Routes>
      <ToastContainer />
    </div>
  );
};

export default App;
