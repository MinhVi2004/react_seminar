import React from "react";
import { Routes, Route } from "react-router-dom";
import Content from "../components/Content/Content";
import Home from "../pages/Home/Home";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/:topic" element={<Content />} />
      <Route path="/:topic/post/:id" element={<Content />} />
    </Routes>
  );
};

export default AppRoutes;
