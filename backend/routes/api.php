<?php

use App\Http\Controllers\Api\ContentController;
use App\Http\Controllers\Api\InquiryController;
use Illuminate\Support\Facades\Route;

// Website content for the Nuxt frontend (cached until something is saved in the admin panel).
Route::get('content', ContentController::class)->name('api.content');

// Inquiry form on the Contact page. 6 per 10 minutes per IP.
Route::post('inquiries', [InquiryController::class, 'store'])->middleware('throttle:6,10')->name('api.inquiries');
