<?php

namespace App\Filament\Resources\Clients\Pages;

use App\Filament\Resources\Clients\ClientResource;
use App\Models\Client;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ManageRecords;

class ManageClients extends ManageRecords
{
    protected static string $resource = ClientResource::class;

    protected function getHeaderActions(): array
    {
        return [CreateAction::make()->label('Add client')->modalWidth('lg')
            ->mutateDataUsing(fn (array $data) => $data + ['sort' => (int) Client::max('sort') + 1])];
    }
}
