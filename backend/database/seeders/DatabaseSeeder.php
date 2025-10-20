<?php
namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Category;
use App\Models\Post;
use App\Models\Comment;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::create([
            'name'=>'Admin User',
            'email'=>'admin@example.com',
            'password'=>Hash::make('password'),
            'role'=>'admin'
        ]);

        $user = User::create([
            'name'=>'Regular User',
            'email'=>'user@example.com',
            'password'=>Hash::make('password'),
            'role'=>'user'
        ]);

        $cat1 = Category::create(['name'=>'Tech','slug'=>'tech']);
        $cat2 = Category::create(['name'=>'Lifestyle','slug'=>'lifestyle']);

        $post1 = Post::create([
            'title'=>'First Tech Post',
            'content'=>'This is a sample tech post content.',
            'user_id'=>$admin->id,
            'category_id'=>$cat1->id,
            'published_at'=>now()
        ]);

        $post2 = Post::create([
            'title'=>'Lifestyle Tips',
            'content'=>'Some lifestyle tips here.',
            'user_id'=>$user->id,
            'category_id'=>$cat2->id,
            'published_at'=>now()
        ]);

        Post::create([
            'title'=>'Another Post',
            'content'=>'Content for another post.',
            'user_id'=>$user->id,
            'category_id'=>$cat1->id,
            'published_at'=>now()
        ]);

        Comment::create([
            'post_id'=>$post1->id,
            'user_id'=>$user->id,
            'content'=>'Great tech post!'
        ]);

        Comment::create([
            'post_id'=>$post2->id,
            'user_id'=>$admin->id,
            'content'=>'Nice lifestyle tips!'
        ]);
    }
}
