<?php

namespace App\Filament\Resources\Sections;

use App\Filament\Resources\Sections\Pages\EditSection;
use App\Filament\Resources\Sections\Pages\ListSections;
use App\Filament\Support\SectionSchema;
use App\Models\Section;
use BackedEnum;
use Filament\Actions\EditAction;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Text;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Grouping\Group;
use Filament\Tables\Table;
use UnitEnum;

/** Company info, menu, header, footer and the copy, photos and videos of every page. */
class SectionResource extends Resource
{
    protected static ?string $model = Section::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedSquares2x2;

    protected static string|UnitEnum|null $navigationGroup = 'Pages & settings';

    protected static ?int $navigationSort = 1;

    protected static ?string $modelLabel = 'page section';

    protected static ?string $pluralModelLabel = 'Pages & site settings';

    protected static ?string $navigationLabel = 'Pages & site settings';

    protected static ?string $recordTitleAttribute = 'label';

    public static function form(Schema $schema): Schema
    {
        $record = $schema->getRecord();

        return $schema->columns(1)->components([
            ...($record?->help ? [Text::make($record->help)->color('gray')] : []),
            ...SectionSchema::for($record?->data ?? []),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->defaultGroup(Group::make('group')->label('')->collapsible())
            ->defaultSort('sort')
            ->paginated(false)
            ->columns([
                TextColumn::make('label')->label('Section')->weight('medium')->description(fn ($record) => $record->help)->wrap()->searchable(),
                TextColumn::make('updated_at')->label('Last change')->since()->color('gray'),
            ])
            ->recordUrl(fn ($record) => static::getUrl('edit', ['record' => $record]))
            ->recordActions([EditAction::make()]);
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function canDelete($record): bool
    {
        return false;
    }

    public static function getPages(): array
    {
        return [
            'index' => ListSections::route('/'),
            'edit' => EditSection::route('/{record}/edit'),
        ];
    }
}
