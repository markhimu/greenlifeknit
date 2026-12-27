<?php

namespace App\Filament\Resources\People\Pages;

use App\Filament\Resources\People\PersonResource;
use App\Models\Person;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ManageRecords;

class ManagePeople extends ManageRecords
{
    protected static string $resource = PersonResource::class;

    protected function getHeaderActions(): array
    {
        return [CreateAction::make()->label('Add person')->modalWidth('3xl')
            ->mutateDataUsing(fn (array $data) => $data + ['sort' => (int) Person::max('sort') + 1])];
    }
}
