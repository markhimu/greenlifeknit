<?php

namespace App\Filament\Support;

use Filament\Forms\Components\FileUpload;

/**
 * Uploads: stored on the public disk under uploads/<folder>. Photos are resized in the browser before upload,
 * so pages stay light even when someone uploads a 12-megapixel phone photo.
 */
class Media
{
    public static function image(string $name, string $label, string $folder, ?string $ratio = null, int $width = 1800): FileUpload
    {
        return FileUpload::make($name)
            ->label($label)
            ->image()
            ->acceptedFileTypes(['image/jpeg', 'image/png', 'image/webp'])
            ->disk('public')
            ->directory("uploads/{$folder}")
            ->visibility('public')
            ->imageEditor()
            ->when($ratio, fn (FileUpload $f) => $f->imageEditorAspectRatioOptions([$ratio, null]))
            ->automaticallyResizeImagesMode('contain')
            ->automaticallyResizeImagesToWidth((string) $width)
            ->automaticallyResizeImagesToHeight((string) $width)
            ->maxSize(8192)
            ->helperText('JPG, PNG or WebP, up to 8 MB. Large photos are resized automatically.');
    }

    /** Logos keep transparency and are not cropped. */
    public static function logo(string $name, string $label, string $folder): FileUpload
    {
        return FileUpload::make($name)
            ->label($label)
            ->image()
            ->acceptedFileTypes(['image/png', 'image/webp', 'image/jpeg'])
            ->disk('public')
            ->directory("uploads/{$folder}")
            ->visibility('public')
            ->maxSize(4096)
            ->helperText('PNG (transparent background works best), WebP or JPG, up to 4 MB.');
    }

    public static function video(string $name, string $label, string $folder = 'video'): FileUpload
    {
        return FileUpload::make($name)
            ->label($label)
            ->acceptedFileTypes(['video/mp4', 'video/webm'])
            ->disk('public')
            ->directory("uploads/{$folder}")
            ->visibility('public')
            ->maxSize(40960)
            ->helperText('MP4 (H.264), up to 40 MB. Keep it short and muted: 10 to 30 seconds, 1280 px wide is plenty.');
    }

    public static function document(string $name, string $label, string $folder = 'documents'): FileUpload
    {
        return FileUpload::make($name)
            ->label($label)
            ->acceptedFileTypes(['application/pdf'])
            ->disk('public')
            ->directory("uploads/{$folder}")
            ->visibility('public')
            ->preserveFilenames()
            ->maxSize(30720)
            ->helperText('PDF, up to 30 MB.');
    }
}
