<?php

namespace App\Http\Controllers;

use Illuminate\Http\Response;
use Illuminate\Support\Facades\Artisan;
use Throwable;

/**
 * Setup and updates for hosting without a terminal (cPanel): open https://<api-domain>/install/<INSTALL_TOKEN>.
 * First time: creates the tables, the first admin account and the website content, and shows the admin password.
 * After that (storage/app/installed exists) it only runs new database migrations, so an updated release can be
 * finished the same way; content, inquiries and accounts are never touched again.
 * Remove INSTALL_TOKEN from .env when done; without it the link answers 404.
 */
class InstallController extends Controller
{
    public function __invoke(string $token): Response
    {
        $expected = (string) config('app.install_token');
        $lock = storage_path('app/installed');
        abort_if($expected === '' || ! hash_equals($expected, $token), 404);
        $update = is_file($lock);

        $log = [];
        try {
            Artisan::call('migrate', ['--force' => true]);
            $log[] = Artisan::output();
            if ($update) {
                Artisan::call('optimize:clear');
                $log[] = 'Update finished: database is up to date. Content, inquiries and accounts were not changed.';
                $log[] = 'Delete INSTALL_TOKEN from .env now.';

                return response(implode("\n", array_map('trim', $log)), 200)->header('Content-Type', 'text/plain; charset=utf-8');
            }
            Artisan::call('db:seed', ['--force' => true]);
            $log[] = Artisan::output();
            file_put_contents($lock, now()->toDateTimeString());
        } catch (Throwable $e) {
            $log[] = 'Setup failed: '.$e->getMessage();
            $log[] = 'Check DB_DATABASE, DB_USERNAME and DB_PASSWORD in .env, then open this link again.';

            return response(implode("\n", $log), 500)->header('Content-Type', 'text/plain; charset=utf-8');
        }

        $log[] = "Done. Sign in at ".url('/admin')." with the admin account above and change the password.";
        $log[] = 'Delete INSTALL_TOKEN from .env now. (Opening the link again only runs database updates.)';

        return response(implode("\n", array_map('trim', $log)), 200)->header('Content-Type', 'text/plain; charset=utf-8');
    }
}
