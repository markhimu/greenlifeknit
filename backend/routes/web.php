<?php

use App\Http\Controllers\InstallController;
use Illuminate\Support\Facades\Route;

// This app only serves the admin panel (/admin) and the website's API (/api); the website itself runs on Cloudflare.
Route::redirect('/', '/admin');

// One-time setup on hosting without a terminal (only when INSTALL_TOKEN is set in .env).
Route::get('install/{token}', InstallController::class)->middleware('throttle:10,1');
