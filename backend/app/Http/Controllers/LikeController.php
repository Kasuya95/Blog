<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\Comment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LikeController extends Controller
{
    public function togglePostLike(Post $post)
    {
        $user = Auth::user();
        $like = $post->likes()->where('user_id', $user->id)->first();

        if ($like) {
            $like->delete();
            return response()->json(['liked' => false, 'likes_count' => $post->likes()->count()]);
        } else {
            $post->likes()->create(['user_id' => $user->id]);
            return response()->json(['liked' => true, 'likes_count' => $post->likes()->count()]);
        }
    }

    public function toggleCommentLike(Comment $comment)
    {
        $user = Auth::user();
        $like = $comment->likes()->where('user_id', $user->id)->first();

        if ($like) {
            $like->delete();
            return response()->json(['liked' => false, 'likes_count' => $comment->likes()->count()]);
        } else {
            $comment->likes()->create(['user_id' => $user->id]);
            return response()->json(['liked' => true, 'likes_count' => $comment->likes()->count()]);
        }
    }
}