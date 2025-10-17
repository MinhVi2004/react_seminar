import React from "react";
import "./Home.scss";
import Navbar from "../Navbar/Navbar";
import Content from "../Content/Content";
import AppRoutes from "../../routes/AppRoutes";

const Home = () => {
  return (
    <div className="wrappper">
      <Navbar />
      <div className="content">
        <AppRoutes />
      </div>
    </div>
  );
};

export default Home;
