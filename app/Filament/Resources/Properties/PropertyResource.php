<?php

namespace App\Filament\Resources\Properties;

use App\Filament\Resources\Properties\Pages\CreateProperty;
use App\Filament\Resources\Properties\Pages\EditProperty;
use App\Filament\Resources\Properties\Pages\ListProperties;
use App\Filament\Resources\Properties\Schemas\PropertyForm;
use App\Filament\Resources\Properties\Tables\PropertiesTable;
use App\Models\Property;
use BackedEnum;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Form;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class PropertyResource extends Resource
{
    protected static ?string $model = Property::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedRectangleStack;

    public static function form(Schema $schema): Schema
    {
        return $schema
            ->schema([
                TextInput::make('title')
                    ->label('عنوان العقار')
                    ->required(),
                TextInput::make('price')
                    ->label('السعر')
                    ->numeric()
                    ->required(),
                TextInput::make('location')
                    ->label('الموقع')
                    ->required(),
                TextInput::make('area')
                    ->label('المساحة')
                    ->required(),
                TextInput::make('bedrooms')
                    ->label('عدد غرف النوم')
                    ->numeric()
                    ->required(),
                TextInput::make('bathrooms')
                    ->label('عدد دورات المياه')
                    ->numeric()
                    ->required(),
                FileUpload::make('image')
                    ->label('الصورة الرئيسية')
                    ->disk('public')
                    ->directory('properties')
                    ->image()
                    ->directory('properties')
                    ->required(),
                Toggle::make('is_featured')
                    ->label('عقار مميز')
                    ->default(false),
            ]);
    }


   public static function table(Table $table): Table
{
    return $table
        ->columns([
            TextColumn::make('title')
                ->label('العنوان')
                ->searchable()
                ->sortable(),

            TextColumn::make('price')
                ->label('السعر')
                ->sortable(),

            TextColumn::make('location')
                ->label('الموقع'),

            TextColumn::make('area')
                ->label('المساحة'),

            TextColumn::make('bedrooms')
                ->label('غرف'),

            TextColumn::make('bathrooms')
                ->label('حمامات'),

            ImageColumn::make('image')
                ->label('الصورة')
                ->square(),
        ])
        ->actions([
            EditAction::make(),
            DeleteAction::make(),
        ])
        ->bulkActions([
            DeleteBulkAction::make(),
        ]);
}


    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListProperties::route('/'),
            'create' => CreateProperty::route('/create'),
            'edit' => EditProperty::route('/{record}/edit'),
        ];
    }
}
