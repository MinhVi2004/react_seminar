import React from "react";
import "./Topic.scss";

const Topic = ({ topicName }) => {
  return (
    <div className="content_topic">
      <span className="content_topic_name">Chủ đề :</span>
      <span className="content_topic_text">{topicName}</span>
    </div>
  );
};

export default Topic;
