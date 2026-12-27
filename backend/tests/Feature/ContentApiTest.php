<?php

namespace Tests\Feature;

use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\Section;
use Database\Seeders\ContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ContentApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Storage::fake('public');
        $this->seed(ContentSeeder::class);
    }

    public function test_content_has_every_section_and_list_in_the_website_shape(): void
    {
        $res = $this->getJson('/api/content')->assertOk();

        foreach (['company', 'nav', 'stats', 'seo', 'header', 'footer', 'cta', 'labels', 'errorPage', 'home', 'about', 'facilities',
            'productsPage', 'sustainability', 'contact', 'units', 'productCats', 'products', 'certifications', 'clients', 'people'] as $key) {
            $res->assertJsonPath($key, fn ($v) => $v !== null);
        }
        $res->assertJsonPath('company.name', 'Green Life Knit Composite Ltd.')
            ->assertJsonPath('company.logo', '/images/logo.png')
            ->assertJsonPath('company.profilePdf', '/downloads/green-life-company-profile-2026.pdf')
            ->assertJsonPath('home.hero.video', '/video/hero.mp4')
            ->assertJsonPath('home.intro.image', 'building')
            ->assertJsonPath('units.0.id', 'knitting')
            ->assertJsonPath('units.0.photos.0.name', 'knitting-machine')
            ->assertJsonPath('productCats.*.id', ['men', 'women', 'boys', 'girls'])
            ->assertJsonPath('products.0.img', 'products/men-001')
            ->assertJsonCount(211, 'products')
            ->assertJsonCount(19, 'certifications')
            ->assertJsonCount(6, 'people');

        $board = collect($res->json('people'))->where('group', 'board');
        $this->assertSame(['Managing Director', 'Deputy Managing Director', 'Director', 'Director'], $board->pluck('role')->all());
        // seeded files are mirrored to storage so the admin can show them
        Storage::disk('public')->assertExists(['site/images/building.webp', 'site/video/hero.mp4', 'site/images/products/men-001.webp']);
    }

    public function test_saving_in_the_admin_clears_the_cached_content(): void
    {
        $this->getJson('/api/content')->assertJsonPath('home.hero.line1', 'Knit to finish,');

        $home = Section::where('key', 'home')->first();
        $data = $home->data;
        $data['hero']['line1'] = 'Knit, dye, sew,';
        $home->update(['data' => $data]);

        $this->getJson('/api/content')->assertJsonPath('home.hero.line1', 'Knit, dye, sew,');
    }

    public function test_uploads_become_urls_and_hidden_items_are_left_out(): void
    {
        $women = ProductCategory::where('key', 'women')->first();
        Product::query()->update(['is_active' => false]);
        Product::create(['product_category_id' => $women->id, 'image' => 'uploads/products/new.webp', 'sort' => 999]);

        $res = $this->getJson('/api/content')->assertJsonCount(1, 'products');
        $this->assertStringEndsWith('/storage/uploads/products/new.webp', $res->json('products.0.img'));
        $this->assertSame('women', $res->json('products.0.cat'));

        $women->update(['is_active' => false]);
        $this->getJson('/api/content')->assertJsonCount(0, 'products')->assertJsonCount(3, 'productCats');
    }

    public function test_empty_fields_come_back_as_text(): void
    {
        $company = Section::where('key', 'company')->first();
        $data = $company->data;
        $data['logoLine2'] = null;
        $data['offices'][0]['fax'] = null;
        $company->update(['data' => $data]);

        $this->getJson('/api/content')->assertJsonPath('company.logoLine2', '')->assertJsonPath('company.offices.0.fax', '');
    }
}
