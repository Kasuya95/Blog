<?php
namespace App\Http\Controllers;
use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PostController extends Controller {
    public function index() {
        $posts = Post::with(['user','category'])
            ->withCount('likes')
            ->with(['likes' => function ($query) {
                $query->where('user_id', Auth::id());
            }])
            ->orderByDesc('published_at')->get();
        return response()->json($posts);
    }
    public function show(Post $post)
    {
        $post->load(['user', 'category', 'comments.user', 'likes']);

        // Eager load likes for comments and a specific relation for the current user's like
        $post->load(['comments.likes', 'comments' => function ($query) {
            $query->with('user')->withCount('likes');
        }]);

        // Add a 'liked' attribute to each comment
        $post->comments->each(function ($comment) {
            $comment->liked = $comment->likes->where('user_id', Auth::id())->isNotEmpty();
        });

        // Add attributes for the post itself
        $post->likes_count = $post->likes->count();
        $post->liked = $post->likes->where('user_id', Auth::id())->isNotEmpty();

        return response()->json($post);
    }
    public function store(Request $request) {
        $data = $request->validate([
            'title'=>'required|string|max:255',
            'content'=>'required|string',
            'category_id'=>'nullable|exists:categories,id',
            'published_at'=>'nullable|date'
        ]);
        $post = Auth::user()->posts()->create($data);
        return response()->json($post,201);
    }
    public function update(Request $request, Post $post) {
        if ($post->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        $data = $request->validate([
            'title'=>'required|string|max:255',
            'content'=>'required|string',
            'category_id'=>'nullable|exists:categories,id',
            'published_at'=>'nullable|date'
        ]);
        $post->update($data);
        return response()->json($post);
    }
    public function destroy(Post $post) {
        if (Auth::user()->role !== 'admin' && $post->user_id !== Auth::id()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        $post->delete();
        return response()->json(['message'=>'Post deleted']);
    }

    public function userPosts() {
        $posts = Auth::user()->posts()->with(['user','category'])->orderByDesc('published_at')->get();
        return response()->json($posts);
    }
}
