<?php

namespace App\Filament\Support;

use App\Support\Fields;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\TagsInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Component;
use Filament\Schemas\Components\Section;
use Illuminate\Support\Str;

/**
 * Builds an edit form for a page section from the shape of its content, so every part of the website (company
 * info, menu, footer, each page's copy) can be edited without a hand-written form for each.
 *   image / logo / cover / poster …  -> photo upload        video -> video upload       profilePdf -> PDF upload
 *   text                             -> input (long text: text area)
 *   list of short words              -> tags                list of sentences -> list of text areas
 *   list of objects                  -> repeatable cards with the same fields
 *   object                           -> a group of fields   number / yes-no -> number / switch
 */
class SectionSchema
{
    public static function for(mixed $data): array
    {
        if (is_array($data) && array_is_list($data)) {
            return [self::field($data, 'data', 'Items', 'items')];
        }

        return self::children(is_array($data) ? $data : [], 'data');
    }

    private static function children(array $data, string $prefix): array
    {
        $out = [];
        foreach ($data as $key => $value) {
            $out[] = self::field($value, $prefix === '' ? (string) $key : "{$prefix}.{$key}", self::label((string) $key), (string) $key);
        }

        return $out;
    }

    private static function field(mixed $value, string $path, string $label, string $key): Component|FileUpload|TextInput|Textarea|Toggle|TagsInput|Repeater
    {
        $folder = 'pages';
        switch (Fields::kind($key)) {
            case 'image':
                return in_array($key, ['logo', 'favicon'], true) ? Media::logo($path, $label, $folder) : Media::image($path, $label, $folder);
            case 'video':
                return Media::video($path, $label);
            case 'document':
                return Media::document($path, $label);
        }
        if (is_bool($value)) {
            return Toggle::make($path)->label($label);
        }
        if (is_int($value) || is_float($value)) {
            return TextInput::make($path)->label($label)->numeric();
        }
        if (is_string($value) || $value === null) {
            return mb_strlen((string) $value) > 90
                ? Textarea::make($path)->label($label)->rows(3)->autosize()
                : TextInput::make($path)->label($label)->helperText(self::hint($key));
        }
        if (array_is_list($value)) {
            if ($value === [] || collect($value)->every(fn ($v) => is_string($v))) {
                // sentences get a text area each; short words (markets, fabrics) are tags
                if (collect($value)->contains(fn ($v) => mb_strlen($v) > 40)) {
                    return Repeater::make($path)->label($label)
                        ->simple(Textarea::make('text')->rows(2)->autosize()->required())
                        ->reorderable()->addActionLabel('Add line')->defaultItems(0);
                }

                return TagsInput::make($path)->label($label)->reorderable()->helperText('Type and press Enter to add. Drag to reorder.');
            }
            // list of objects: use the union of their keys, keeping the first value that is not empty for each key
            $shape = [];
            foreach (collect($value)->filter(fn ($v) => is_array($v)) as $item) {
                foreach ($item as $k => $v) {
                    if (! array_key_exists($k, $shape) || $shape[$k] === null || $shape[$k] === '' || $shape[$k] === []) {
                        $shape[$k] = $v;
                    }
                }
            }

            return Repeater::make($path)
                ->label($label)
                ->schema(self::children($shape, ''))
                ->columns(collect($shape)->every(fn ($v) => ! is_array($v) && mb_strlen((string) $v) <= 90) && count($shape) > 1 ? 2 : 1)
                ->reorderable()
                ->collapsible()
                ->collapsed(count($value) > 4)
                ->itemLabel(fn (array $state): ?string => self::preview($state))
                ->addActionLabel('Add item')
                ->defaultItems(0);
        }

        // object
        return Section::make($label)->schema(self::children($value, $path))->collapsible()->compact();
    }

    /** Friendlier names for keys that read badly when spelled out. */
    private const LABELS = [
        'seoTitle' => 'Page title (browser tab and Google)',
        'seoDescription' => 'Page description (Google and link previews)',
        'line1' => 'Headline, line 1',
        'line2' => 'Headline, line 2',
        'image2' => 'Second photo',
        'imageAlt' => 'Photo description',
        'image2Alt' => 'Second photo description',
        'logoLine1' => 'Logo text, line 1',
        'logoLine2' => 'Logo text, line 2 (small, green)',
        'profilePdf' => 'Company profile (PDF)',
        'shareImage' => 'Picture shown when a link is shared',
        'siteName' => 'Site name (after every page title)',
        'to' => 'Link',
        'mapQuery' => 'Map location',
        'sealBadge' => 'Seal centre letters',
        'seal' => 'Rotating seal text',
        'faxLabel' => 'Word after the fax number',
        'cta' => 'Inquiry band',
        'qty' => 'Quantity column',
        'extraOptions' => 'Extra choices after the product categories',
        'wordmark' => 'Large background word',
    ];

    private static function label(string $key): string
    {
        return self::LABELS[$key] ?? (is_numeric($key) ? 'Item' : Str::ucfirst(Str::lower(Str::headline($key))));
    }

    private static function hint(string $key): ?string
    {
        return match (true) {
            $key === 'to' || Str::endsWith($key, 'Link') || $key === 'link' => 'Page link on this website, e.g. /about or /contact#inquiry',
            $key === 'icon' => 'Icon name: leaf, drop, users, globe, check, phone, mail, pin',
            $key === 'mapQuery' => 'Address or place name used for the Google map on the Contact page.',
            $key === 'highlight' => 'The word in the headline that is drawn in lime green.',
            Str::endsWith($key, 'Alt') => 'Describes the photo for screen readers and search engines.',
            default => null,
        };
    }

    /** First words of the item, used as the collapsed card title. */
    public static function preview(mixed $state): ?string
    {
        if (! is_array($state)) {
            return null;
        }
        foreach (['title', 'label', 'name', 'year', 'value', 'type', 'text'] as $k) {
            $v = $state[$k] ?? null;
            if (is_string($v) && $v !== '') {
                return Str::limit($v, 70);
            }
        }

        return null;
    }
}
