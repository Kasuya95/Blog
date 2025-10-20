// src/components/PostCard.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <Link to={`/posts/${post.id}`}>
      <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl hover:-translate-y-2 transform transition duration-300">
        <h2 className="text-2xl font-semibold mb-3 text-gray-800">{post.title}</h2>
        <p className="text-gray-600 mb-4">{post.content.substring(0, 120)}...</p>
        <div className="text-sm text-gray-500 flex justify-between">
          <span>{post.category?.name || "Uncategorized"}</span>
          <span>{post.user?.name || "Unknown"}</span>
        </div>
      </div>
    </Link>
  );
}
