<?php

namespace Tests\Feature;

use App\Mail\NewInquiry;
use App\Models\Inquiry;
use App\Models\Section;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class InquiryApiTest extends TestCase
{
    use RefreshDatabase;

    private array $valid = [
        'name' => 'Anna Weber', 'company' => 'Nordic Basics GmbH', 'email' => 'anna@example.com', 'phone' => '+49 30 1234',
        'country' => 'Germany', 'product' => 'Women', 'quantity' => '5,000', 'message' => 'French terry sets, 300 GSM, AW27.',
    ];

    public function test_an_inquiry_is_stored_and_emailed_to_the_company(): void
    {
        Mail::fake();
        Section::create(['key' => 'company', 'group' => 'Site-wide', 'label' => 'Company', 'data' => ['email' => 'info@greenlifebd.com']]);

        $res = $this->postJson('/api/inquiries', $this->valid)->assertCreated();

        $inquiry = Inquiry::sole();
        $this->assertSame($res->json('reference'), $inquiry->reference);
        $this->assertMatchesRegularExpression('/^GL-\d{6}-[A-F0-9]{5}$/', $inquiry->reference);
        $this->assertSame('new', $inquiry->status);
        Mail::assertSent(NewInquiry::class, fn ($m) => $m->hasTo('info@greenlifebd.com') && $m->hasReplyTo('anna@example.com'));
    }

    public function test_required_fields_and_email_are_checked(): void
    {
        $this->postJson('/api/inquiries', ['email' => 'not-an-email'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'company', 'email', 'message']);
        $this->assertDatabaseCount('inquiries', 0);
    }

    public function test_bots_filling_the_hidden_field_are_turned_away(): void
    {
        $this->postJson('/api/inquiries', $this->valid + ['website' => 'http://spam.example'])->assertUnprocessable();
        $this->assertDatabaseCount('inquiries', 0);
    }

    public function test_a_failing_mail_server_does_not_lose_the_inquiry(): void
    {
        config(['mail.inquiry_to' => 'sales@greenlifebd.com', 'mail.default' => 'smtp', 'mail.mailers.smtp.host' => '127.0.0.1', 'mail.mailers.smtp.port' => 1]);

        $this->postJson('/api/inquiries', $this->valid)->assertCreated();
        $this->assertDatabaseCount('inquiries', 1);
    }

    public function test_more_than_six_inquiries_in_ten_minutes_are_refused(): void
    {
        Mail::fake();
        for ($i = 0; $i < 6; $i++) {
            $this->postJson('/api/inquiries', $this->valid)->assertCreated();
        }
        $this->postJson('/api/inquiries', $this->valid)->assertTooManyRequests();
    }
}
