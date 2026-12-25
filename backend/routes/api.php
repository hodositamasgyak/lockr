<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ClothingItemController;

Route::get('/test', function () {
    return response()->json([
        'message' => 'Laravel backend connected!'
    ]);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::apiResource('clothing-items', ClothingItemController::class);
});
