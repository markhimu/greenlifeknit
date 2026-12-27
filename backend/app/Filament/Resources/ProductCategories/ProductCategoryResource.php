<?php

namespace App\Filament\Resources\ProductCategories;

use App\Filament\Resources\ProductCategories\Pages\ManageProductCategories;
use App\Filament\Support\Media;
use App\Models\ProductCategory;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Grid;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Table;
use UnitEnum;

/** Gallery categories (Men, Women, Boys, Girls): tabs on the Products page and cards on the home page. */
class ProductCategoryResource extends Resource
{
    protected static ?string $model = ProductCategory::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedTag;

    protected static string|UnitEnum|null $navigationGroup = 'Website content';

    protected static ?int $navigationSort = 2;

    protected static ?string $modelLabel = 'product category';

    protected static ?string $pluralModelLabel = 'Product categories';

    protected static ?string $navigationLabel = 'Product categories';

    protected static ?string $recordTitleAttribute = 'label';

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(2)->components([
            TextInput::make('label')->label('Name (tab and card title)')->required()->maxLength(60),
            TextInput::make('singular')->label('Caption under each photo')->maxLength(60)->helperText('e.g. Menswear. Leave empty to use the name.'),
            TextInput::make('key')->label('Link key')->required()->maxLength(30)->alphaDash()->unique(ignoreRecord: true)
                ->helperText('Used in the address: /products?type=men. Short, lowercase, no spaces.'),
            Toggle::make('is_active')->label('Show on the website')->default(true)->inline(false),
            Textarea::make('description')->label('Short description')->rows(2)->columnSpanFull()->maxLength(300),
            Grid::make(2)->columnSpanFull()->schema([
                Media::image('cover', 'Home page card photo', 'categories', '4:5', 1200),
                Media::image('hover', 'Photo shown on hover', 'categories', '4:5', 1200),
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
                ImageColumn::make('cover')->label('')->disk('public')->height(64),
                TextColumn::make('label')->label('Category')->weight('medium')->description(fn ($record) => $record->description)->wrap(),
                TextColumn::make('key')->label('Link key')->color('gray'),
                TextColumn::make('products_count')->counts('products')->label('Photos'),
                ToggleColumn::make('is_active')->label('Shown'),
            ])
            ->recordActions([
                EditAction::make()->modalWidth('3xl'),
                DeleteAction::make()->hidden(fn ($record) => $record->products()->exists())->tooltip('Only empty categories can be deleted'),
            ]);
    }

    public static function getPages(): array
    {
        return ['index' => ManageProductCategories::route('/')];
    }
}
