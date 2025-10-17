// src/pages/PostDetail.js
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './PostDetail.scss';

const PostDetail = () => {
    const { topic, id } = useParams();
    const [post, setPost] = useState(null);

    useEffect(() => {
        axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
            .then(response => setPost(response.data))
            .catch(error => console.error(error));
    }, [id]);

    if (!post) return <p>Loading...</p>;

    return (
        <div className="post-detail">
            <Link to={`/${topic}`} className="back-button">← Quay lại</Link>
            <h1 className="post-detail-title">{post.title}</h1>
            <p>{post.body}</p>
        </div>
    );
};

export default PostDetail;
