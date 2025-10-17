import React, { useState, useEffect } from "react";
import Button from "../Calc/ButtonCal/Button";
import "./Calc.scss";

const Casio = () => {
  const [isDarkMode, SetIsDarkMode] = useState(false);
  const [value, SetValue] = useState("");
  const [equal, SetEqual] = useState();
  const [result, SetResult] = useState();
  const [checkRs, SetCheckRs] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDarkMode]);

  const state = [
    "Clear",
    "CA",
    "(",
    ")",
    7,
    8,
    9,
    "*",
    "%",
    4,
    5,
    6,
    "/",
    "+",
    1,
    2,
    3,
    "-",
    0,
    ".",
    "Ans",
    "=",
  ];

  const handleToggleTheme = () => {
    SetIsDarkMode(!isDarkMode);
  };

  const handleOnClick = (newValue) => {
    SetResult();
    if (checkRs === true) {
      const operators = ["+", "-", "*", "/", "%"];
      if (operators.includes(newValue)) {
        SetValue("Ans");
      } else {
        SetValue("");
      }
      SetCheckRs(false);
    }
    SetValue((prevValue) =>
      prevValue === "" ? newValue : prevValue + String(newValue)
    );
  };

  const handleClear = () => {
    SetResult();
    SetValue("");
  };

  const handleCA = () => {
    SetResult();
    SetCheckRs(false);
    SetValue((prevValue) =>
      prevValue.length > 1 ? prevValue.slice(0, -1) : ""
    );
  };

  const handleEqual = () => {
    try {
      const rs = value.includes("Ans") ? value.replace("Ans", equal) : value;
      const result = eval(rs);
      SetResult(result.toString());
      SetEqual(result.toString());
      SetCheckRs(true);
    } catch (error) {
      SetResult("Error");
      SetEqual("Error");
      SetCheckRs(true);
    }
  };

  return (
    <div className={`casio-wrapper ${isDarkMode ? "dark-mode" : ""}`}>
      <div className="toggleBtn" onClick={handleToggleTheme}></div>
      <div className="container1">
        <h2 className="input">{value}</h2>
        <h1 className="container1_result">
          {result && "= "}
          {result}
        </h1>
        {state.map((item, index) => (
          <Button
            key={index}
            value={item}
            onClick={() =>
              item === "Clear"
                ? handleClear()
                : item === "CA"
                ? handleCA()
                : item === "="
                ? handleEqual()
                : handleOnClick(item)
            }
            styleType={
              item === "="
                ? "secondary"
                : item === "+"
                ? "primary"
                : item === "Clear"
                ? "delbutton"
                : "default"
            }
          />
        ))}
      </div>
    </div>
  );
};

export default Casio;
