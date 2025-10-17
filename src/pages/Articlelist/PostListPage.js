// src/pages/PostListPage.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import "./PostListPage.scss";

const PostListPage = () => {
  const [posts, setPosts] = useState([]);
  const { topic } = useParams();

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((response) => setPosts(response.data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="post-list-page">
      <h1 className="title-article">Danh sách bài viết</h1>
      <div className="post-list">
        {posts.map((post) => (
          <div key={post.id} className="post-item">
            <Link to={`/${topic}/post/${post.id}`} className="post-title">
              {post.title}
            </Link>
            <p className="post-body">{post.body.substring(0, 100)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostListPage;
