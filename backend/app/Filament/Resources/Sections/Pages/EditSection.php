<?php

namespace App\Filament\Resources\Sections\Pages;

use App\Filament\Resources\Sections\SectionResource;
use App\Support\Content;
use Filament\Resources\Pages\EditRecord;

class EditSection extends EditRecord
{
    protected static string $resource = SectionResource::class;

    public function getTitle(): string
    {
        return $this->getRecord()->label;
    }

    public function getSubheading(): ?string
    {
        return $this->getRecord()->group;
    }

    /** Repeaters keep items under generated keys; store plain lists, as the website expects. */
    protected function mutateFormDataBeforeSave(array $data): array
    {
        $data['data'] = Content::lists($data['data'] ?? []);

        return $data;
    }
}
