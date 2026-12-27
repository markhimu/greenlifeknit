<?php

namespace App\Support;

/**
 * Which keys in the page sections hold files rather than text. The admin form shows an upload for these, the
 * seeder copies the shipped file into storage, and the API turns the stored path back into what the website
 * expects. Keep these names in step with frontend/app/data/pages.ts and site.ts.
 */
class Fields
{
    public const IMAGES = ['image', 'image2', 'logo', 'cover', 'hover', 'favicon', 'shareImage', 'poster'];

    public const VIDEOS = ['video'];

    public const DOCUMENTS = ['profilePdf'];

    public static function kind(string $key): ?string
    {
        return match (true) {
            in_array($key, self::IMAGES, true) => 'image',
            in_array($key, self::VIDEOS, true) => 'video',
            in_array($key, self::DOCUMENTS, true) => 'document',
            default => null,
        };
    }
}
