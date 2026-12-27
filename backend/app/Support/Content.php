<?php

namespace App\Support;

use App\Models\Certification;
use App\Models\Client;
use App\Models\Person;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\Section;
use App\Models\Unit;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

/**
 * Builds the website's content payload (GET /api/content) in the exact shape of frontend/app/data/site.ts and
 * pages.ts. Cached until anything is saved in the admin panel (see AppServiceProvider).
 */
class Content
{
    public const CACHE_KEY = 'site-content';

    public static function payload(): array
    {
        return Cache::rememberForever(self::CACHE_KEY, fn () => self::build());
    }

    public static function forget(): void
    {
        Cache::forget(self::CACHE_KEY);
    }

    public static function build(): array
    {
        $out = [];
        foreach (Section::orderBy('sort')->get() as $section) {
            $out[$section->key] = self::strings(Assets::map(self::lists($section->data), [Assets::class, 'toSite']));
        }

        $out['units'] = Unit::where('is_active', true)->orderBy('sort')->orderBy('id')->get()->map(fn (Unit $u) => [
            'id' => $u->slug,
            'name' => (string) $u->name,
            'title' => $u->title,
            'summary' => (string) $u->summary,
            'photos' => collect(self::lists($u->photos ?? []))->filter(fn ($p) => ! empty($p['image']))
                ->map(fn ($p) => ['name' => Assets::toSite($p['image']), 'alt' => (string) ($p['alt'] ?? '')])->values()->all(),
            'facts' => self::rows($u->facts, ['label', 'value']),
            'machines' => self::rows($u->machines, ['type', 'model', 'qty', 'origin']),
        ])->values()->all();

        $cats = ProductCategory::where('is_active', true)->orderBy('sort')->orderBy('id')->get();
        $out['productCats'] = $cats->map(fn (ProductCategory $c) => [
            'id' => $c->key,
            'label' => $c->label,
            'singular' => $c->singular ?: $c->label,
            'text' => (string) $c->description,
            'cover' => Assets::toSite($c->cover),
            'hover' => Assets::toSite($c->hover),
        ])->values()->all();

        $keys = $cats->pluck('key', 'id');
        $out['products'] = Product::where('is_active', true)->whereIn('product_category_id', $keys->keys())
            ->orderBy('sort')->orderBy('id')->get()
            ->map(fn (Product $p) => ['img' => Assets::toSite($p->image), 'cat' => $keys[$p->product_category_id], 'title' => (string) $p->title])
            ->values()->all();

        $out['certifications'] = Certification::where('is_active', true)->orderBy('sort')->orderBy('id')->get()
            ->map(fn ($c) => ['logo' => Assets::toSite($c->logo), 'name' => $c->name])->values()->all();

        $out['clients'] = Client::where('is_active', true)->orderBy('sort')->orderBy('id')->get()
            ->map(fn ($c) => ['logo' => Assets::toSite($c->logo), 'name' => (string) $c->name])->values()->all();

        $out['people'] = Person::where('is_active', true)->orderBy('sort')->orderBy('id')->get()->map(fn (Person $p) => [
            'name' => $p->name,
            'role' => $p->role,
            'group' => $p->group,
            'img' => Assets::toSite($p->photo),
            'email' => (string) $p->email,
            'phone' => (string) $p->phone,
        ])->values()->all();

        return $out;
    }

    /** Repeaters keep items under generated keys; the website wants plain lists. Applied recursively. */
    public static function lists(mixed $v): mixed
    {
        if (! is_array($v)) {
            return $v;
        }
        $isList = array_is_list($v) || (count($v) > 0 && collect(array_keys($v))->every(fn ($k) => is_string($k) && Str::isUuid($k)));
        $mapped = array_map([self::class, 'lists'], $v);

        return $isList ? array_values($mapped) : $mapped;
    }

    /** Empty form fields come back as null; the website expects text. */
    public static function strings(mixed $v): mixed
    {
        if (is_array($v)) {
            return array_map([self::class, 'strings'], $v);
        }

        return $v ?? '';
    }

    /** A repeater of rows -> list of rows with exactly these keys (text). */
    private static function rows(?array $rows, array $keys): array
    {
        return collect(self::lists($rows ?? []))
            ->filter(fn ($r) => is_array($r))
            ->map(fn ($r) => collect($keys)->mapWithKeys(fn ($k) => [$k => (string) ($r[$k] ?? '')])->all())
            ->values()->all();
    }
}
