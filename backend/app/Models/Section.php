<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** One editable block of the website (company info, menu, a page's copy). `data` mirrors frontend/app/data/pages.ts. */
class Section extends Model
{
    protected $fillable = ['key', 'group', 'label', 'help', 'data', 'sort'];

    protected function casts(): array
    {
        return ['data' => 'array'];
    }
}
