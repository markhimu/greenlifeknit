<?php

namespace App\Filament\Resources\Certifications;

use App\Filament\Resources\Certifications\Pages\ManageCertifications;
use App\Filament\Support\Media;
use App\Models\Certification;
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

/** Logos on the home page strip and the Sustainability page. */
class CertificationResource extends Resource
{
    protected static ?string $model = Certification::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedCheckBadge;

    protected static string|UnitEnum|null $navigationGroup = 'Website content';

    protected static ?int $navigationSort = 4;

    protected static ?string $modelLabel = 'certification';

    protected static ?string $pluralModelLabel = 'Certifications';

    protected static ?string $navigationLabel = 'Certifications';

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(1)->components([
            TextInput::make('name')->label('Name')->required()->maxLength(120),
            Media::logo('logo', 'Logo', 'certifications')->required(),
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
        return ['index' => ManageCertifications::route('/')];
    }
}
