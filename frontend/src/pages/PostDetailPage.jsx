// src/pages/PostDetailPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import api from '../api';

function PostDetailPage() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState("");
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingContent, setEditingContent] = useState("");
  const { id } = useParams();
  const { user } = useOutletContext();

  useEffect(() => {
    api.get(`/api/posts/${id}`)
      .then(response => {
        setPost(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching post:', error);
        setLoading(false);
      });
  }, [id]);

  const handleLikePost = () => {
    api.post(`/api/posts/${id}/like`)
      .then(res => {
        setPost(prevPost => ({
          ...prevPost,
          liked: res.data.liked,
          likes_count: prevPost.likes_count + (res.data.liked ? 1 : -1)
        }));
      })
      .catch(console.error);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    api.post(`/api/posts/${id}/comments`, { content: comment })
      .then(res => {
        setPost({ ...post, comments: [...post.comments, res.data] });
        setComment("");
      })
      .catch(console.error);
  };

  const handleLikeComment = (commentId) => {
    api.post(`/api/comments/${commentId}/like`)
      .then(res => {
        const updatedComments = post.comments.map(c => {
          if (c.id === commentId) {
            return { ...c, liked: res.data.liked, likes_count: res.data.likes_count };
          }
          return c;
        });
        setPost({ ...post, comments: updatedComments });
      })
      .catch(console.error);
  };

  const handleDeleteComment = (commentId) => {
    api.delete(`/api/comments/${commentId}`)
      .then(() => {
        const updatedComments = post.comments.filter(c => c.id !== commentId);
        setPost({ ...post, comments: updatedComments });
      })
      .catch(console.error);
  };

  const handleUpdateComment = (commentId) => {
    api.put(`/api/comments/${commentId}`, { content: editingContent })
      .then(res => {
        const updatedComments = post.comments.map(c => {
          if (c.id === commentId) {
            return res.data;
          }
          return c;
        });
        setPost({ ...post, comments: updatedComments });
        setEditingCommentId(null);
        setEditingContent("");
      })
      .catch(console.error);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!post) {
    return <div>Post not found.</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-700">{post.content}</p>

      {user && (
        <div className="flex items-center space-x-4 mt-4">
          <button onClick={handleLikePost} className="text-blue-500">
            {post.liked ? 'Unlike' : 'Like'}
          </button>
          <span>{post.likes_count} Likes</span>
        </div>
      )}

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Comments</h2>
        {post.comments.map(c => (
          <div key={c.id} className="border-b py-2">
            <p className="font-semibold">{c.user.name}</p>
            {editingCommentId === c.id ? (
              <div>
                <textarea
                  value={editingContent}
                  onChange={(e) => setEditingContent(e.target.value)}
                  className="w-full border rounded-lg p-2"
                />
                <button onClick={() => handleUpdateComment(c.id)} className="bg-green-500 text-white px-2 py-1 rounded-lg">Save</button>
                <button onClick={() => setEditingCommentId(null)} className="bg-gray-500 text-white px-2 py-1 rounded-lg ml-2">Cancel</button>
              </div>
            ) : (
              <p>{c.content}</p>
            )}
            <div className="flex items-center space-x-4 mt-2">
              <button onClick={() => handleLikeComment(c.id)} className="text-blue-500">{c.liked ? 'Unlike' : 'Like'}</button>
              <span>{c.likes_count} Likes</span>
              {user && user.id === c.user_id && (
                <>
                  <button onClick={() => { setEditingCommentId(c.id); setEditingContent(c.content); }} className="text-yellow-500">Edit</button>
                  <button onClick={() => handleDeleteComment(c.id)} className="text-red-500">Delete</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {user && (
        <form onSubmit={handleCommentSubmit} className="mt-8">
          <h3 className="text-xl font-bold mb-4">Add a Comment</h3>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full border rounded-lg p-2"
            rows="4"
            placeholder="Write your comment..."
          ></textarea>
          <button type="submit" className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
            Submit Comment
          </button>
        </form>
      )}
    </div>
  );
}

export default PostDetailPage;
