<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

/** Gallery category (Men, Women, Boys, Girls). `key` is used in links: /products?type=<key>. */
class ProductCategory extends Model
{
    protected $fillable = ['key', 'label', 'singular', 'description', 'cover', 'hover', 'sort', 'is_active'];

    protected function casts(): array
    {
        return ['is_active' => 'boolean'];
    }

    public function products(): HasMany
    {
        return $this->hasMany(Product::class);
    }
}
