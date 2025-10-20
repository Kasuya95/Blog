<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\LikeController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/user', [AuthController::class, 'user'])->middleware('auth:sanctum');

Route::get('/posts', [PostController::class, 'index']);
Route::get('/posts/{post}', [PostController::class, 'show']);
Route::post('/posts', [PostController::class, 'store'])->middleware('auth:sanctum');
Route::put('/posts/{post}', [PostController::class, 'update'])->middleware('auth:sanctum');
Route::delete('/posts/{post}', [PostController::class, 'destroy'])->middleware('auth:sanctum');

Route::get('/user/posts', [PostController::class, 'userPosts'])->middleware('auth:sanctum');

Route::post('/posts/{post}/comments', [CommentController::class, 'store'])->middleware('auth:sanctum');
Route::put('/comments/{comment}', [CommentController::class, 'update'])->middleware('auth:sanctum');
Route::delete('/comments/{comment}', [CommentController::class, 'destroy'])->middleware('auth:sanctum');

Route::get('/posts/{post}/comments', [CommentController::class, 'index']);

Route::post('/posts/{post}/like', [LikeController::class, 'togglePostLike'])->middleware('auth:sanctum');
Route::post('/comments/{comment}/like', [LikeController::class, 'toggleCommentLike'])->middleware('auth:sanctum');

