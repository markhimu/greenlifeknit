<?php

namespace App\Filament\Widgets;

use App\Filament\Resources\Inquiries\InquiryResource;
use App\Filament\Resources\Products\ProductResource;
use App\Models\Inquiry;
use App\Models\Product;
use App\Models\Section;
use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class SiteOverview extends StatsOverviewWidget
{
    protected static ?int $sort = 1;

    protected ?string $pollingInterval = '60s';

    protected function getStats(): array
    {
        $new = Inquiry::where('status', 'new')->count();
        $week = Inquiry::where('created_at', '>=', now()->subDays(7))->count();
        $shown = Product::where('is_active', true)->count();
        $last = Section::max('updated_at');

        return [
            Stat::make('New inquiries', $new)->description($new ? 'Waiting for a reply' : 'All answered')
                ->color($new ? 'warning' : 'success')->url(InquiryResource::getUrl('index')),
            Stat::make('Inquiries this week', $week)->description('Last 7 days'),
            Stat::make('Product photos on the site', $shown)->url(ProductResource::getUrl('index')),
            Stat::make('Pages last edited', $last ? \Illuminate\Support\Carbon::parse($last)->diffForHumans() : '-'),
        ];
    }
}
