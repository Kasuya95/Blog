// src/pages/HomePage.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function HomePage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get("/api/posts")
      .then((res) => setPosts(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">All Posts</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <div key={post.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <Link to={`/posts/${post.id}`}>
              <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
              <p className="text-gray-600 line-clamp-3">{post.content}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
