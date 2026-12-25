<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Outfit extends Model
{
    /** @use HasFactory<\Database\Factories\OutfitFactory> */
    use HasFactory;

    protected $fillable = [
        'user_id',
        'name'
    ];

    public function user(){
        return $this->belongsTo(User::class);
    }

    public function clothingItems(){
        return $this->belongsToMany(ClothingItem::class, 'outfit_items');
    }
}
