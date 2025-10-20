// src/pages/MyPostsPage.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function MyPostsPage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get("/api/user/posts")
      .then((res) => setPosts(res.data))
      .catch(console.error);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      api.delete(`/api/posts/${id}`)
        .then(() => {
          setPosts(posts.filter(post => post.id !== id));
        })
        .catch(console.error);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Posts</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <div key={post.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <Link to={`/posts/${post.id}`}>
              <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
              <p className="text-gray-600 line-clamp-3">{post.content}</p>
            </Link>
            <div className="mt-4 flex justify-end space-x-2">
              <Link to={`/edit-post/${post.id}`} className="text-blue-500 hover:underline">Edit</Link>
              <button onClick={() => handleDelete(post.id)} className="text-red-500 hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
