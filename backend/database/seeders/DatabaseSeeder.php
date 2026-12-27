<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    /**
     * php artisan migrate --seed
     * Creates the first admin account (ADMIN_EMAIL / ADMIN_PASSWORD from .env, or a random password printed once)
     * and loads the website's current content.
     */
    public function run(): void
    {
        $email = config('app.admin_email');
        if (! User::where('email', $email)->exists()) {
            $password = config('app.admin_password') ?: Str::password(14, symbols: false);
            User::create(['name' => 'Green Life Admin', 'email' => $email, 'password' => Hash::make($password)]);
            $this->command?->warn("Admin account: {$email} / {$password}  (change it after the first sign-in)");
        }

        $this->call(ContentSeeder::class);
    }
}
