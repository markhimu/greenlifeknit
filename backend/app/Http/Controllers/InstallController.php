<?php

namespace App\Http\Controllers;

use Illuminate\Http\Response;
use Illuminate\Support\Facades\Artisan;
use Throwable;

/**
 * One-time setup for hosting without a terminal (cPanel): open https://<api-domain>/install/<INSTALL_TOKEN> once.
 * It creates the tables, the first admin account and the website content, shows the admin password, and then
 * locks itself (storage/app/installed). Remove INSTALL_TOKEN from .env afterwards.
 */
class InstallController extends Controller
{
    public function __invoke(string $token): Response
    {
        $expected = (string) config('app.install_token');
        $lock = storage_path('app/installed');
        abort_if($expected === '' || ! hash_equals($expected, $token) || is_file($lock), 404);

        $log = [];
        try {
            Artisan::call('migrate', ['--force' => true]);
            $log[] = Artisan::output();
            Artisan::call('db:seed', ['--force' => true]);
            $log[] = Artisan::output();
            file_put_contents($lock, now()->toDateTimeString());
        } catch (Throwable $e) {
            $log[] = 'Setup failed: '.$e->getMessage();
            $log[] = 'Check DB_DATABASE, DB_USERNAME and DB_PASSWORD in .env, then open this link again.';

            return response(implode("\n", $log), 500)->header('Content-Type', 'text/plain; charset=utf-8');
        }

        $log[] = "Done. Sign in at ".url('/admin')." with the admin account above and change the password.";
        $log[] = 'This link is now switched off. You can delete INSTALL_TOKEN from .env.';

        return response(implode("\n", array_map('trim', $log)), 200)->header('Content-Type', 'text/plain; charset=utf-8');
    }
}
