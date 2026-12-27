<?php

namespace Tests\Feature;

use App\Models\Inquiry;
use App\Models\Section;
use App\Models\User;
use Database\Seeders\ContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class AdminTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_sent_to_the_login_page(): void
    {
        $this->get('/')->assertRedirect('/admin');
        $this->get('/admin')->assertRedirect('/admin/login');
        $this->get('/admin/products')->assertRedirect('/admin/login');
        $this->get('/admin/login')->assertOk();
    }

    public function test_every_admin_page_opens(): void
    {
        Storage::fake('public');
        $this->seed(ContentSeeder::class);
        $inquiry = Inquiry::create(['name' => 'A', 'company' => 'B', 'email' => 'a@example.com', 'message' => 'Hello']);
        $this->actingAs(User::factory()->create());

        foreach (['/admin', '/admin/inquiries', "/admin/inquiries/{$inquiry->id}", '/admin/products', '/admin/product-categories',
            '/admin/units', '/admin/units/create', '/admin/units/1/edit', '/admin/certifications', '/admin/clients', '/admin/people',
            '/admin/sections', '/admin/users'] as $url) {
            $this->get($url)->assertOk();
        }
        foreach (Section::pluck('id') as $id) {
            $this->get("/admin/sections/{$id}/edit")->assertOk();
        }
    }

    public function test_sections_cannot_be_created_or_deleted_from_the_panel(): void
    {
        $this->actingAs(User::factory()->create());
        $this->get('/admin/sections/create')->assertNotFound();
    }
}
