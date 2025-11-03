<?php

use App\Models\Property;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home', [
        'featuredProperties' => Property::all(),
    ]);
});

Route::get('/properties', function () {
    return Inertia::render('Properties', [
        'properties' => Property::all(),
    ]);
});

Route::get('/services', function () {
    return Inertia::render('Services');
});

Route::get("/properties/{id}", function ($id) {
    return Inertia::render('PropertyDetail', [
        'property' => Property::findOrFail($id)
    ]);


})->name('property.show');



