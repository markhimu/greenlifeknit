<?php

namespace App\Filament\Resources\Products;

use App\Filament\Resources\Products\Pages\ManageProducts;
use App\Filament\Support\Media;
use App\Models\Product;
use App\Models\ProductCategory;
use BackedEnum;
use Filament\Actions\BulkAction;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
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
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Filters\TernaryFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Collection;
use UnitEnum;

/** Photos in the product gallery (/products). */
class ProductResource extends Resource
{
    protected static ?string $model = Product::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedPhoto;

    protected static string|UnitEnum|null $navigationGroup = 'Website content';

    protected static ?int $navigationSort = 1;

    protected static ?string $modelLabel = 'product photo';

    protected static ?string $pluralModelLabel = 'Products';

    protected static ?string $navigationLabel = 'Products';

    public static function categoryOptions(): array
    {
        return ProductCategory::orderBy('sort')->pluck('label', 'id')->all();
    }

    public static function form(Schema $schema): Schema
    {
        return $schema->columns(1)->components([
            Media::image('image', 'Photo', 'products', '2:3', 1200)->required(),
            Select::make('product_category_id')->label('Category')->options(fn () => self::categoryOptions())->required()->native(false),
            TextInput::make('title')->label('Caption (optional)')->maxLength(120)->helperText('Shown under the photo. Leave empty to show the category name.'),
            Toggle::make('is_active')->label('Show on the website')->default(true),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->reorderable('sort')
            ->defaultSort('sort')
            ->paginated([24, 48, 96, 'all'])
            ->defaultPaginationPageOption(48)
            ->columns([
                ImageColumn::make('image')->label('')->disk('public')->height(96)->extraImgAttributes(['loading' => 'lazy', 'style' => 'border-radius:8px']),
                TextColumn::make('category.label')->label('Category')->badge()->sortable(),
                TextColumn::make('title')->label('Caption')->placeholder('-')->searchable(),
                ToggleColumn::make('is_active')->label('Shown'),
                TextColumn::make('updated_at')->label('Changed')->since()->color('gray')->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                SelectFilter::make('product_category_id')->label('Category')->options(fn () => self::categoryOptions()),
                TernaryFilter::make('is_active')->label('Shown on the website'),
            ])
            ->recordActions([EditAction::make()->modalWidth('lg'), DeleteAction::make()])
            ->toolbarActions([
                BulkActionGroup::make([
                    BulkAction::make('move')->label('Move to category')->icon(Heroicon::OutlinedArrowsRightLeft)
                        ->schema([Select::make('category')->label('Category')->options(fn () => self::categoryOptions())->required()])
                        ->action(fn (Collection $records, array $data) => $records->each->update(['product_category_id' => $data['category']]))
                        ->deselectRecordsAfterCompletion(),
                    BulkAction::make('show')->label('Show on the website')->icon(Heroicon::OutlinedEye)
                        ->action(fn (Collection $records) => $records->each->update(['is_active' => true]))->deselectRecordsAfterCompletion(),
                    BulkAction::make('hide')->label('Hide from the website')->icon(Heroicon::OutlinedEyeSlash)
                        ->action(fn (Collection $records) => $records->each->update(['is_active' => false]))->deselectRecordsAfterCompletion(),
                    DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return ['index' => ManageProducts::route('/')];
    }
}
