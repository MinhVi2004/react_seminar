import React from "react";
import "./Button.scss";

const Button = ({ value, onClick, styleType }) => {
  return (
    <button onClick={onClick} className={`button button--${styleType}`}>
      {value}
    </button>
  );
};

export default Button;
