// src/components/CommentForm.jsx
import React, { useState } from "react";
import axios from "axios";

export default function CommentForm({ postId }) {
  const [content, setContent] = useState("");

  const submitComment = e => {
    e.preventDefault();
    axios.post("/api/comments", { post_id: postId, content })
      .then(() => {
        setContent("");
        window.location.reload();
      });
  };

  return (
    <form onSubmit={submitComment} className="space-y-2">
      <textarea
        className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Write a comment..."
      />
      <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg">
        Submit
      </button>
    </form>
  );
}
