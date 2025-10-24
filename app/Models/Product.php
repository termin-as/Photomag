<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = ['name', 'description', 'price', 'image', 'brand_id'];

    public function toBrand()
    {
        return $this->belongsTo(Brand::class);
    }
}
