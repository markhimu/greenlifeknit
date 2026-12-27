<?php

namespace Database\Seeders;

use App\Models\Certification;
use App\Models\Client;
use App\Models\Person;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\Section;
use App\Models\Unit;
use App\Support\Assets;
use App\Support\Content;
use App\Support\Sections;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Schema;
use RuntimeException;

/**
 * Fills the admin panel with the website's current content: database/seeders/content.json, written by
 * `npm run export-content` in ../frontend. Files the website ships are mirrored to storage/app/public/site so
 * the admin shows them (see App\Support\Assets). Re-running replaces all content; inquiries and staff accounts
 * are kept.
 */
class ContentSeeder extends Seeder
{
    public function run(): void
    {
        $file = database_path('seeders/content.json');
        if (! is_file($file)) {
            throw new RuntimeException('content.json missing: run `npm run export-content` in ../frontend first.');
        }
        $json = json_decode(File::get($file), true, flags: JSON_THROW_ON_ERROR);
        $s = $json['sections'];
        $c = $json['collections'];
        $file = fn (?string $v) => Assets::fromSite($v);

        Schema::disableForeignKeyConstraints();
        foreach ([Product::class, ProductCategory::class, Section::class, Unit::class, Certification::class, Client::class, Person::class] as $model) {
            $model::query()->truncate();
        }
        Schema::enableForeignKeyConstraints();

        $order = array_keys(Sections::DEFINITIONS);
        foreach (Sections::DEFINITIONS as $key => [$group, $label, $help]) {
            if (! array_key_exists($key, $s)) {
                continue;
            }
            Section::create([
                'key' => $key, 'group' => $group, 'label' => $label, 'help' => $help,
                'data' => Assets::map($s[$key], $file), 'sort' => array_search($key, $order, true),
            ]);
        }

        foreach ($c['units'] as $i => $u) {
            Unit::create([
                'slug' => $u['id'], 'name' => $u['name'], 'title' => $u['title'], 'summary' => $u['summary'],
                'photos' => array_map(fn ($p) => ['image' => $file($p['name']), 'alt' => $p['alt']], $u['photos']),
                'facts' => $u['facts'], 'machines' => $u['machines'], 'sort' => $i,
            ]);
        }

        $cats = [];
        foreach ($c['productCats'] as $i => $cat) {
            $cats[$cat['id']] = ProductCategory::create([
                'key' => $cat['id'], 'label' => $cat['label'], 'singular' => $cat['singular'], 'description' => $cat['text'],
                'cover' => $file($cat['cover']), 'hover' => $file($cat['hover']), 'sort' => $i,
            ])->id;
        }
        foreach ($c['products'] as $i => $p) {
            Product::create(['product_category_id' => $cats[$p['cat']], 'image' => $file($p['img']), 'title' => $p['title'] ?: null, 'sort' => $i]);
        }

        foreach ($c['certifications'] as $i => $x) {
            Certification::create(['name' => $x['name'], 'logo' => $file($x['logo']), 'sort' => $i]);
        }
        foreach ($c['clients'] as $i => $x) {
            Client::create(['name' => $x['name'] ?: null, 'logo' => $file($x['logo']), 'sort' => $i]);
        }
        foreach ($c['people'] as $i => $x) {
            Person::create([
                'name' => $x['name'], 'role' => $x['role'], 'group' => $x['group'], 'photo' => $file($x['img']),
                'email' => $x['email'] ?: null, 'phone' => $x['phone'] ?: null, 'sort' => $i,
            ]);
        }

        Content::forget();
        $this->command?->info(sprintf('Content loaded: %d sections, %d units, %d categories, %d products, %d certifications, %d clients, %d people.',
            Section::count(), Unit::count(), ProductCategory::count(), Product::count(), Certification::count(), Client::count(), Person::count()));
    }
}
