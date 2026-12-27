<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class InstallTest extends TestCase
{
    use RefreshDatabase;

    protected function tearDown(): void
    {
        @unlink(storage_path('app/installed'));
        parent::tearDown();
    }

    public function test_the_setup_link_is_off_without_a_token(): void
    {
        config(['app.install_token' => null]);
        $this->get('/install/anything')->assertNotFound();
    }

    public function test_the_setup_link_needs_the_right_token_and_seeds_only_once(): void
    {
        Storage::fake('public');
        @unlink(storage_path('app/installed'));
        config(['app.install_token' => 'secret-token-123', 'app.admin_email' => 'owner@greenlifebd.com', 'app.admin_password' => null]);

        $this->get('/install/wrong')->assertNotFound();
        $this->get('/install/secret-token-123')->assertOk()->assertSee('owner@greenlifebd.com')->assertSee('Content loaded');
        $this->assertSame(1, User::count());
        $this->assertDatabaseCount('products', 211);

        // a second visit (after uploading a newer release) only migrates: no second admin, content untouched
        \App\Models\Product::query()->limit(1)->delete();
        $this->get('/install/secret-token-123')->assertOk()->assertSee('Update finished');
        $this->assertSame(1, User::count());
        $this->assertDatabaseCount('products', 210);
    }
}
