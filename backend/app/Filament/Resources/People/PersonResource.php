<?php

namespace App\Filament\Resources\People;

use App\Filament\Resources\People\Pages\ManagePeople;
use App\Filament\Support\Media;
use App\Models\Person;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Grouping\Group;
use Filament\Tables\Table;
use UnitEnum;

/** Board of directors (with portraits, About and home page) and management contacts (About and Contact page). */
class PersonResource extends Resource
{
    protected static ?string $model = Person::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedUserGroup;

    protected static string|UnitEnum|null $navigationGroup = 'Website content';

    protected static ?int $navigationSort = 6;

    protected static ?string $modelLabel = 'person';

    protected static ?string $pluralModelLabel = 'People';

    protected static ?string $navigationLabel = 'People (board & management)';

    protected static ?string $recordTitleAttribute = 'name';

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(2)->components([
            TextInput::make('name')->label('Name')->required()->maxLength(120),
            TextInput::make('role')->label('Designation')->required()->maxLength(160),
            Select::make('group')->label('Shown under')->options(Person::GROUPS)->required()->default('board')->native(false),
            Toggle::make('is_active')->label('Show on the website')->default(true)->inline(false),
            TextInput::make('email')->label('Email')->email()->maxLength(160),
            TextInput::make('phone')->label('Phone')->tel()->maxLength(40),
            Media::image('photo', 'Portrait (4:5)', 'people', '4:5', 1000)->columnSpanFull()
                ->helperText('Head and shoulders, portrait. Board members are shown with their photo; management with phone or email.'),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->reorderable('sort')
            ->defaultSort('sort')
            ->paginated(false)
            ->defaultGroup(Group::make('group')->label('')->getTitleFromRecordUsing(fn ($record) => Person::GROUPS[$record->group] ?? $record->group))
            ->columns([
                ImageColumn::make('photo')->label('')->disk('public')->height(56)->extraImgAttributes(['style' => 'border-radius:8px']),
                TextColumn::make('name')->label('Name')->weight('medium')->description(fn ($record) => $record->role)->searchable(),
                TextColumn::make('email')->label('Email')->placeholder('-'),
                TextColumn::make('phone')->label('Phone')->placeholder('-'),
                ToggleColumn::make('is_active')->label('Shown'),
            ])
            ->recordActions([EditAction::make()->modalWidth('3xl'), DeleteAction::make()]);
    }

    public static function getPages(): array
    {
        return ['index' => ManagePeople::route('/')];
    }
}
