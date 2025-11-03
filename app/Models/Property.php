<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Property extends Model
{
    use HasFactory;

    protected $fillable = [

         'title',
        'price',
        'location',
        'area',
        'bedrooms',
        'bathrooms',
        'image',
        'is_featured',
    ];

    protected $casts = [
        'features' => 'array',
        'images' => 'array',
        'price' => 'decimal:2',
        'is_featured' => 'boolean'
    ];

    // Accessor for formatted price
    public function getFormattedPriceAttribute()
    {
        return number_format($this->price) . ' ريال';
    }

    // Scope for featured properties
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    // Scope for active properties
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }
}
