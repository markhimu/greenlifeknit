<?php

namespace App\Filament\Resources\Units;

use App\Filament\Resources\Units\Pages\CreateUnit;
use App\Filament\Resources\Units\Pages\EditUnit;
use App\Filament\Resources\Units\Pages\ListUnits;
use App\Filament\Support\Media;
use App\Filament\Support\SectionSchema;
use App\Models\Unit;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Tabs;
use Filament\Schemas\Components\Tabs\Tab;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Table;
use UnitEnum;

/** Factory units on the Facilities page (also listed in the footer). */
class UnitResource extends Resource
{
    protected static ?string $model = Unit::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedBuildingOffice2;

    protected static string|UnitEnum|null $navigationGroup = 'Website content';

    protected static ?int $navigationSort = 3;

    protected static ?string $modelLabel = 'factory unit';

    protected static ?string $pluralModelLabel = 'Factory units';

    protected static ?string $navigationLabel = 'Factory units';

    protected static ?string $recordTitleAttribute = 'title';

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            Tabs::make()->columnSpanFull()->tabs([
                Tab::make('Overview')->columns(2)->schema([
                    TextInput::make('title')->label('Title')->required()->maxLength(120),
                    TextInput::make('name')->label('Unit (first row of the facts table)')->maxLength(120)->helperText('e.g. Green Life Auto Print'),
                    TextInput::make('slug')->label('Link key')->required()->maxLength(40)->alphaDash()->unique(ignoreRecord: true)
                        ->helperText('Used in links: /facilities#printing. Short, lowercase, no spaces.'),
                    Toggle::make('is_active')->label('Show on the website')->default(true)->inline(false),
                    Textarea::make('summary')->label('Summary')->rows(4)->columnSpanFull()->maxLength(1000),
                ]),
                Tab::make('Photos')->schema([
                    Repeater::make('photos')->label('Photos (the first is shown first)')
                        ->schema([
                            Media::image('image', 'Photo', 'units', '4:3')->required(),
                            TextInput::make('alt')->label('Caption')->maxLength(160)->helperText('Shown on the photo and read by screen readers.'),
                        ])
                        ->grid(2)->reorderable()->collapsible()->itemLabel(fn (array $state) => SectionSchema::preview(['title' => $state['alt'] ?? null]))
                        ->addActionLabel('Add photo')->defaultItems(0),
                ]),
                Tab::make('Facts')->schema([
                    Repeater::make('facts')->label('Facts table')
                        ->schema([
                            TextInput::make('label')->label('Label')->required()->maxLength(80),
                            TextInput::make('value')->label('Value')->required()->maxLength(200),
                        ])
                        ->columns(2)->reorderable()->itemLabel(fn (array $state) => $state['label'] ?? null)->addActionLabel('Add row')->defaultItems(0),
                ]),
                Tab::make('Machinery')->schema([
                    Repeater::make('machines')->label('Machinery list')
                        ->schema([
                            TextInput::make('type')->label('Machine')->required()->maxLength(160)->columnSpan(2),
                            TextInput::make('model')->label('Model / brand')->maxLength(160)->columnSpan(2),
                            TextInput::make('qty')->label('Qty')->maxLength(10),
                            TextInput::make('origin')->label('Origin')->maxLength(60),
                        ])
                        ->columns(6)->reorderable()->collapsible()->collapsed()->itemLabel(fn (array $state) => $state['type'] ?? null)
                        ->addActionLabel('Add machine')->defaultItems(0),
                ]),
            ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->reorderable('sort')
            ->defaultSort('sort')
            ->paginated(false)
            ->columns([
                TextColumn::make('title')->label('Unit')->weight('medium')->description(fn ($record) => $record->name),
                TextColumn::make('slug')->label('Link')->formatStateUsing(fn ($state) => "/facilities#{$state}")->color('gray'),
                TextColumn::make('photos')->label('Photos')->state(fn ($record) => count($record->photos ?? [])),
                TextColumn::make('machines')->label('Machines')->state(fn ($record) => count($record->machines ?? [])),
                ToggleColumn::make('is_active')->label('Shown'),
            ])
            ->recordActions([EditAction::make(), DeleteAction::make()]);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListUnits::route('/'),
            'create' => CreateUnit::route('/create'),
            'edit' => EditUnit::route('/{record}/edit'),
        ];
    }
}
