<?php

namespace App\Filament\Resources\Certifications\Pages;

use App\Filament\Resources\Certifications\CertificationResource;
use App\Models\Certification;
use Filament\Actions\CreateAction;
use Filament\Resources\Pages\ManageRecords;

class ManageCertifications extends ManageRecords
{
    protected static string $resource = CertificationResource::class;

    protected function getHeaderActions(): array
    {
        return [CreateAction::make()->label('Add certification')->modalWidth('lg')
            ->mutateDataUsing(fn (array $data) => $data + ['sort' => (int) Certification::max('sort') + 1])];
    }
}
