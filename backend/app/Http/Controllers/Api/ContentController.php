<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\Content;
use Illuminate\Http\JsonResponse;

class ContentController extends Controller
{
    public function __invoke(): JsonResponse
    {
        return response()->json(Content::payload(), 200, [], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)
            ->header('Cache-Control', 'public, max-age=15');
    }
}
