<?php

namespace App\Filament\Resources\Inquiries;

use App\Filament\Resources\Inquiries\Pages\EditInquiry;
use App\Filament\Resources\Inquiries\Pages\ListInquiries;
use App\Models\Inquiry;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Infolists\Components\TextEntry;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use UnitEnum;

/** Messages from the website's inquiry form (Contact page). */
class InquiryResource extends Resource
{
    public const COLORS = ['new' => 'warning', 'replied' => 'success', 'closed' => 'gray'];

    protected static ?string $model = Inquiry::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedInboxArrowDown;

    protected static string|UnitEnum|null $navigationGroup = 'Inquiries';

    protected static ?int $navigationSort = 1;

    protected static ?string $modelLabel = 'inquiry';

    protected static ?string $pluralModelLabel = 'Inquiries';

    protected static ?string $navigationLabel = 'Buyer inquiries';

    protected static ?string $recordTitleAttribute = 'reference';

    public static function getNavigationBadge(): ?string
    {
        $n = Inquiry::where('status', 'new')->count();

        return $n ? (string) $n : null;
    }

    public static function getNavigationBadgeColor(): ?string
    {
        return 'warning';
    }

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Section::make('Inquiry')->columns(3)->columnSpanFull()->schema([
                TextEntry::make('reference')->label('Reference')->weight('bold')->copyable(),
                TextEntry::make('created_at')->label('Received')->dateTime('d M Y, h:i a'),
                TextEntry::make('product')->label('Product')->placeholder('-'),
                TextEntry::make('name')->label('Name'),
                TextEntry::make('company')->label('Company / brand'),
                TextEntry::make('country')->label('Country')->placeholder('-'),
                TextEntry::make('email')->label('Email')->url(fn ($record) => 'mailto:'.$record->email)->color('primary')->copyable(),
                TextEntry::make('phone')->label('Phone')->placeholder('-')->url(fn ($record) => $record->phone ? 'tel:'.preg_replace('/[^\d+]/', '', $record->phone) : null)->color('primary'),
                TextEntry::make('quantity')->label('Quantity')->placeholder('-'),
                TextEntry::make('message')->label('Message')->columnSpanFull()->prose(),
            ]),
            Section::make('Follow-up')->columns(1)->columnSpanFull()->schema([
                Select::make('status')->label('Status')->options(Inquiry::STATUSES)->required()->native(false),
                Textarea::make('notes')->label('Internal notes')->rows(4)->helperText('Only staff see this.'),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultSort('created_at', 'desc')
            ->columns([
                TextColumn::make('reference')->label('Ref.')->weight('medium')->searchable(),
                TextColumn::make('created_at')->label('Received')->since()->sortable(),
                TextColumn::make('company')->label('Company')->description(fn ($record) => $record->name)->searchable(['company', 'name']),
                TextColumn::make('email')->label('Email')->searchable(),
                TextColumn::make('product')->label('Product')->placeholder('-'),
                TextColumn::make('status')->badge()->formatStateUsing(fn ($state) => Inquiry::STATUSES[$state] ?? $state)
                    ->color(fn ($state) => self::COLORS[$state] ?? 'gray'),
            ])
            ->filters([SelectFilter::make('status')->options(Inquiry::STATUSES)])
            ->recordActions([EditAction::make()->label('Open'), DeleteAction::make()])
            ->toolbarActions([DeleteBulkAction::make()])
            ->emptyStateHeading('No inquiries yet')
            ->emptyStateDescription('Messages sent from the Contact page will appear here.');
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function getPages(): array
    {
        return [
            'index' => ListInquiries::route('/'),
            'edit' => EditInquiry::route('/{record}'),
        ];
    }
}
