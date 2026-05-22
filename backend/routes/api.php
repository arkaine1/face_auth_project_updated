<?php
use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;

Route::post('/register',   [AuthController::class, 'register']);
Route::post('/save-face',  [AuthController::class, 'saveFace']);
Route::post('/login-face', [AuthController::class, 'loginFace']);
