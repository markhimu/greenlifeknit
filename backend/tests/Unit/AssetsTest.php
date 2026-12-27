<?php

namespace Tests\Unit;

use App\Support\Assets;
use App\Support\Content;
use Tests\TestCase;

class AssetsTest extends TestCase
{
    public function test_stored_paths_become_what_the_website_expects(): void
    {
        $this->assertSame('building', Assets::toSite('site/images/building.webp'));
        $this->assertSame('products/men-001', Assets::toSite('site/images/products/men-001.webp'));
        $this->assertSame('/images/logo.png', Assets::toSite('site/images/logo.png'));
        $this->assertSame('/video/hero.mp4', Assets::toSite('site/video/hero.mp4'));
        $this->assertSame('', Assets::toSite(null));
        $this->assertSame('https://cdn.example.com/a.jpg', Assets::toSite('https://cdn.example.com/a.jpg'));
        $this->assertStringEndsWith('/storage/uploads/pages/x.webp', Assets::toSite('uploads/pages/x.webp'));
    }

    public function test_only_file_fields_are_converted(): void
    {
        $data = ['title' => 'building', 'image' => 'building', 'items' => [['image' => 'etp', 'text' => 'etp']], 'video' => '/video/hero.mp4'];
        $out = Assets::map($data, fn ($v) => "[{$v}]");

        $this->assertSame(['title' => 'building', 'image' => '[building]', 'items' => [['image' => '[etp]', 'text' => 'etp']], 'video' => '[/video/hero.mp4]'], $out);
    }

    public function test_repeater_keys_become_plain_lists(): void
    {
        $uuid = fn () => (string) \Illuminate\Support\Str::uuid();
        $data = ['points' => [$uuid() => 'a', $uuid() => 'b'], 'tiles' => [$uuid() => ['title' => 'x']], 'hero' => ['line1' => 'y']];

        $this->assertSame(['points' => ['a', 'b'], 'tiles' => [['title' => 'x']], 'hero' => ['line1' => 'y']], Content::lists($data));
    }
}
