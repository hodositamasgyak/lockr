<?php

namespace App\Http\Controllers;

use App\Models\ClothingItem;
use App\Http\Requests\StoreClothingItemRequest;
use App\Http\Requests\UpdateClothingItemRequest;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\Request;

class ClothingItemController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        return response()->json(
            $request->user()->clothingItems()->with(['color', 'category'])->get()
        );
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreClothingItemRequest $request)
    {
        $imagePath = $request->file('image')->store('clothes', 'local');

        $clothingItem = $request->user()->clothingItems()->create([
            'name' => $request->name,
            'image_path' => $imagePath,
            'color_id' => $request->color_id,
            'category_id' => $request->category_id,
        ]);

        return response()->json($clothingItem, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, $id)
    {
        $clothingItem = $request->user()->clothingItems()->with(['color', 'category'])->findOrFail($id);

        return response()->json($clothingItem);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(ClothingItem $clothingItem)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateClothingItemRequest $request, $id)
    {
        $clothingItem = $request->user()->clothingItems()->findOrFail($id);

        $data = $request->validated();

        if ($request->hasFile('image')) {
            Storage::disk('local')->delete($clothingItem->image_path);

            $data['image_path'] = $request->file('image')->store('clothes', 'local');
        }

        unset($data['image']);

        $clothingItem->update($data);

        return response()->json($clothingItem);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, $id)
    {
        $clothingItem = $request->user()->clothingItems()->findOrFail($id);

        Storage::disk('local')->delete($clothingItem->image_path);

        $clothingItem->delete();

        return response()->json([
            'message' => 'Clothing item deleted successfully.'
        ]);
    }
}
