<?php

namespace App\Filament\Resources\Products\Pages;

use App\Filament\Resources\Products\ProductResource;
use App\Filament\Support\Media;
use App\Models\Product;
use Filament\Actions\Action;
use Filament\Actions\CreateAction;
use Filament\Forms\Components\Select;
use Filament\Notifications\Notification;
use Filament\Resources\Pages\ManageRecords;
use Filament\Support\Icons\Heroicon;

class ManageProducts extends ManageRecords
{
    protected static string $resource = ProductResource::class;

    protected function getHeaderActions(): array
    {
        return [
            // many photos at once, all in one category, added to the end of the gallery
            Action::make('upload')->label('Upload many photos')->icon(Heroicon::OutlinedArrowUpTray)->color('primary')
                ->modalWidth('3xl')
                ->schema([
                    Select::make('category')->label('Category')->options(fn () => ProductResource::categoryOptions())->required()->native(false),
                    Media::image('images', 'Photos', 'products', null, 1200)->multiple()->reorderable()->appendFiles()->panelLayout('grid')
                        ->maxFiles(60)->required()->helperText('Up to 60 photos at a time, JPG, PNG or WebP, up to 8 MB each. Portrait (2:3) photos fit the gallery best.'),
                ])
                ->action(function (array $data) {
                    $sort = (int) Product::max('sort');
                    foreach (array_values($data['images']) as $i => $path) {
                        Product::create(['product_category_id' => $data['category'], 'image' => $path, 'sort' => $sort + $i + 1, 'is_active' => true]);
                    }
                    Notification::make()->success()->title(count($data['images']).' photos added')->send();
                }),
            CreateAction::make()->label('Add one photo')->color('gray')->modalWidth('lg')
                ->mutateDataUsing(fn (array $data) => $data + ['sort' => (int) Product::max('sort') + 1]),
        ];
    }
}
