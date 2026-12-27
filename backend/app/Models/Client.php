<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** A buyer brand logo in the "Brands we make for" wall. */
class Client extends Model
{
    protected $fillable = ['name', 'logo', 'sort', 'is_active'];

    protected function casts(): array
    {
        return ['is_active' => 'boolean'];
    }
}
