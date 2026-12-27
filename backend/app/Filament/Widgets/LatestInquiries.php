<?php

namespace App\Filament\Widgets;

use App\Filament\Resources\Inquiries\InquiryResource;
use App\Models\Inquiry;
use Filament\Actions\Action;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget;

class LatestInquiries extends TableWidget
{
    protected static ?int $sort = 2;

    protected int|string|array $columnSpan = 'full';

    protected static ?string $heading = 'Latest inquiries';

    public function table(Table $table): Table
    {
        return $table
            ->query(Inquiry::query()->latest()->limit(8))
            ->paginated(false)
            ->columns([
                TextColumn::make('reference')->label('Ref.')->weight('medium'),
                TextColumn::make('created_at')->label('Received')->since(),
                TextColumn::make('company')->label('Company')->description(fn ($record) => $record->name),
                TextColumn::make('email')->label('Email'),
                TextColumn::make('product')->label('Product')->placeholder('-'),
                TextColumn::make('status')->badge()->formatStateUsing(fn ($state) => Inquiry::STATUSES[$state] ?? $state)
                    ->color(fn ($state) => InquiryResource::COLORS[$state] ?? 'gray'),
            ])
            ->recordActions([Action::make('open')->label('Open')->url(fn ($record) => InquiryResource::getUrl('edit', ['record' => $record]))])
            ->emptyStateHeading('No inquiries yet')
            ->emptyStateDescription('Messages from the website\'s Contact page will appear here.');
    }
}
