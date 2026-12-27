<?php

namespace App\Filament\Resources\Clients;

use App\Filament\Resources\Clients\Pages\ManageClients;
use App\Filament\Support\Media;
use App\Models\Client;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Table;
use UnitEnum;

/** Brand logos in the "Brands we make for" wall on the home page. */
class ClientResource extends Resource
{
    protected static ?string $model = Client::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedBuildingStorefront;

    protected static string|UnitEnum|null $navigationGroup = 'Website content';

    protected static ?int $navigationSort = 5;

    protected static ?string $modelLabel = 'client';

    protected static ?string $pluralModelLabel = 'Clients';

    protected static ?string $navigationLabel = 'Clients';

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(1)->components([
            TextInput::make('name')->label('Brand name (optional, read by screen readers)')->maxLength(120),
            Media::logo('logo', 'Logo', 'clients')->required(),
            Toggle::make('is_active')->label('Show on the website')->default(true),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->reorderable('sort')
            ->defaultSort('sort')
            ->paginated(false)
            ->columns([
                ImageColumn::make('logo')->label('')->disk('public')->height(48)->extraImgAttributes(['style' => 'object-fit:contain;max-width:140px']),
                TextColumn::make('name')->label('Name')->placeholder('-')->searchable(),
                ToggleColumn::make('is_active')->label('Shown'),
            ])
            ->recordActions([EditAction::make()->modalWidth('lg'), DeleteAction::make()]);
    }

    public static function getPages(): array
    {
        return ['index' => ManageClients::route('/')];
    }
}
