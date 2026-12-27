<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** Board member (shown with a portrait) or management contact (shown with phone / email). */
class Person extends Model
{
    public const GROUPS = ['board' => 'Board of directors', 'management' => 'Management (direct contacts)'];

    protected $table = 'people';

    protected $fillable = ['name', 'role', 'group', 'photo', 'email', 'phone', 'sort', 'is_active'];

    protected function casts(): array
    {
        return ['is_active' => 'boolean'];
    }
}
