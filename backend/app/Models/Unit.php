<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** A factory unit on the Facilities page: photos, key facts and machinery list. */
class Unit extends Model
{
    protected $fillable = ['slug', 'name', 'title', 'summary', 'photos', 'facts', 'machines', 'sort', 'is_active'];

    protected function casts(): array
    {
        return ['photos' => 'array', 'facts' => 'array', 'machines' => 'array', 'is_active' => 'boolean'];
    }
}
