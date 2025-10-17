import React from "react";
import "./Detail.scss";

const Detail = ({ items }) => {
  return (
    <div className="content_detail">
      <span className="content_detail_name">Chi tiết </span>
      <ul className="content_detail_list">
        {items.map((item, index) => (
          <li className="content_detail_item" key={index}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Detail;
