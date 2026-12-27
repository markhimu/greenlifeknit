<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\NewInquiry;
use App\Models\Inquiry;
use App\Models\Section;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Throwable;

/** The website's inquiry form. Stored for the admin panel and emailed to the team. */
class InquiryController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        // the hidden "website" field stays empty for people; bots fill it
        abort_if($request->filled('website'), 422, 'Please try again.');

        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'company' => ['required', 'string', 'max:160'],
            'email' => ['required', 'email', 'max:160'],
            'phone' => ['nullable', 'string', 'max:40'],
            'country' => ['nullable', 'string', 'max:80'],
            'product' => ['nullable', 'string', 'max:120'],
            'quantity' => ['nullable', 'string', 'max:80'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        $inquiry = Inquiry::create($data + [
            'ip' => $request->ip(),
            'user_agent' => Str::limit((string) $request->userAgent(), 250, ''),
        ]);

        $to = config('mail.inquiry_to') ?: (Section::where('key', 'company')->value('data')['email'] ?? null);
        if ($to) {
            try {
                Mail::to($to)->send(new NewInquiry($inquiry));
            } catch (Throwable $e) {
                // the inquiry is saved either way; a mail problem must not lose it
                Log::warning('Inquiry email failed: '.$e->getMessage(), ['inquiry' => $inquiry->reference]);
            }
        }

        return response()->json(['reference' => $inquiry->reference], 201);
    }
}
