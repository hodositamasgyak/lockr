<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OutfitItem extends Model
{
    /** @use HasFactory<\Database\Factories\OutfitItemFactory> */
    use HasFactory;

    protected $fillable = [
        'outfit_id',
        'clothing_item_id'
    ];

    public function outfit(){
        return $this->belongsTo(Outfit::class);
    }

    public function clothingItem(){
        return $this->belongsTo(ClothingItem::class);
    }
}
