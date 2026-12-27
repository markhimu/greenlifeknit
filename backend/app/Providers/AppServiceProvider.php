<?php

namespace App\Providers;

use App\Models\Certification;
use App\Models\Client;
use App\Models\Person;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\Section;
use App\Models\Unit;
use App\Support\Content;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        // Any change to website content clears the cached /api/content payload.
        foreach ([Section::class, Unit::class, ProductCategory::class, Product::class, Certification::class, Client::class, Person::class] as $model) {
            $model::saved(fn () => Content::forget());
            $model::deleted(fn () => Content::forget());
        }
    }
}
