<?php

namespace App\Support;

use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * Files the website ships (frontend/public) are mirrored to storage/app/public/site/… so the admin panel can show
 * and replace them. The API hands those back in the website's own form, so it keeps using its optimised copies:
 *   site/images/<name>.webp  <->  <name>               (image name, e.g. "building" or "products/men-001")
 *   site/<path>              <->  /<path>              (e.g. /video/hero.mp4, /images/logo.png)
 * Anything else (uploads/…) is a file uploaded in the admin panel and is returned as a full URL.
 */
class Assets
{
    /** Stored path -> value for the website. */
    public static function toSite(?string $path): string
    {
        if (! $path) {
            return '';
        }
        if (Str::startsWith($path, ['http://', 'https://', '/'])) {
            return $path;
        }
        if (preg_match('#^site/images/(.+)\.webp$#', $path, $m)) {
            return $m[1];
        }
        if (Str::startsWith($path, 'site/')) {
            return '/'.Str::after($path, 'site/');
        }

        return Storage::disk('public')->url($path);
    }

    /** Website value -> stored path (used when loading the bundled content). Copies the file when the frontend is next door. */
    public static function fromSite(?string $value, ?string $publicDir = null): ?string
    {
        if (! $value) {
            return null;
        }
        if (Str::startsWith($value, ['http://', 'https://'])) {
            return $value;
        }
        $relative = Str::startsWith($value, '/') ? ltrim($value, '/') : "images/{$value}.webp";
        $stored = "site/{$relative}";
        $publicDir ??= base_path('../frontend/public');
        $source = "{$publicDir}/{$relative}";
        if (is_file($source) && ! Storage::disk('public')->exists($stored)) {
            Storage::disk('public')->put($stored, File::get($source));
        }

        return $stored;
    }

    /** Walks section data and converts every file field with the given function (by key, see Fields). */
    public static function map(mixed $data, callable $fn): mixed
    {
        if (! is_array($data)) {
            return $data;
        }
        foreach ($data as $key => $value) {
            if (is_string($key) && Fields::kind($key) && (is_string($value) || $value === null)) {
                $data[$key] = $fn($value);
            } elseif (is_array($value)) {
                $data[$key] = self::map($value, $fn);
            }
        }

        return $data;
    }
}
