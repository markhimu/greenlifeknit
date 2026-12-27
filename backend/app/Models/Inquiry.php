<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/** A message from the website's inquiry form. */
class Inquiry extends Model
{
    public const STATUSES = ['new' => 'New', 'replied' => 'Replied', 'closed' => 'Closed'];

    protected $fillable = ['reference', 'name', 'company', 'email', 'phone', 'country', 'product', 'quantity', 'message', 'status', 'notes', 'ip', 'user_agent'];

    protected static function booted(): void
    {
        static::creating(function (Inquiry $inquiry) {
            // GL-<yymmdd>-<5 hex>; drawn again in the rare case the day already has it
            while (! $inquiry->reference || static::where('reference', $inquiry->reference)->exists()) {
                $inquiry->reference = 'GL-'.now()->format('ymd').'-'.strtoupper(substr(bin2hex(random_bytes(3)), 0, 5));
            }
            $inquiry->status ??= 'new';
        });
    }
}
